/*
 * The UniFi steps of a joining server, done by the application.
 *
 * Four plan steps became writes: where the DHCP range starts, which DNS server
 * it hands out, and a name and a reservation for the server and its machines.
 * What is measured here is that each of them is the narrow write it claims to
 * be, and that the guards around the write path were widened by exactly as
 * much as that needs and no further:
 *
 *   - a range or DNS change on the network the controller is reached through
 *     goes through, because it leaves the address and the VLAN alone — while a
 *     change to that network's range still does not;
 *   - a reservation is only ever an update of a client the controller already
 *     knows; one it has not seen is refused, never created;
 *   - a network named by its controller id that has gone is refused, not made
 *     again;
 *   - every value comes from the survey: the range as it is now, the server by
 *     the address it answers on, a machine by the MAC its configuration names;
 *   - and a step whose facts are missing says what is missing, with no write.
 */
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { rmSync } from 'node:fs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url)).replace(/\\/g, '/').replace(/\/$/, '');
const OUT = join(tmpdir(), 'join-apply-' + process.pid + '.mjs').replace(/\\/g, '/');

await build({
  stdin: {
    contents: `export { presets } from '${ROOT}/src/blueprint/registry';
               export { blueprintFromAnswers, defaultAnswers, surveyFacts } from '${ROOT}/src/blueprint/interview';
               export { joinJob, JOIN_AUTOMATED } from '${ROOT}/src/apply/join';
               export { dryRun, writableDiffs } from '${ROOT}/src/apply/dryRun';
               export { dict } from '${ROOT}/src/i18n/index';`,
    resolveDir: ROOT,
    loader: 'ts',
  },
  bundle: true, format: 'esm', outfile: OUT, platform: 'neutral',
  alias: { '@': `${ROOT}/src` }, logLevel: 'error',
  define: { __APP_VERSION__: '"0.0.0"' },
});
const { presets, blueprintFromAnswers, defaultAnswers, surveyFacts, joinJob, JOIN_AUTOMATED, dryRun, writableDiffs, dict } =
  await import(`file://${OUT}`);

let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name}${detail ? '   ' + detail : ''}`);
  if (!ok) failures += 1;
};

const t = dict('en');
const x = t.apply.blocker;
const all = presets('en');

/* ------------------------------------------------------------ the estate */

// A stock UniFi site whose DHCP range covers almost everything, so the server's
// address has to go inside it and the range has to make room.
const lan = {
  id: 'n0', name: 'Default', vlan: null, subnet: '10.0.1.1/24', purpose: 'corporate', enabled: true,
  dhcpEnabled: true, dhcpStart: '10.0.1.2', dhcpStop: '10.0.1.254', dhcpDnsEnabled: false, dhcpDns1: '',
};
const base = {
  id: 's1', startedAt: '', finishedAt: '', log: [], errors: [],
  proxmox: null,
  unifi: {
    site: 'default', devices: [], firewallRules: [], portProfiles: [], wlans: [],
    networks: [lan],
    clients: [
      { mac: 'AA:00:00:00:00:01', hostname: 'tv', ip: '10.0.1.5', network: 'Default', vlan: null, wired: true, apMac: '', oui: '', switchMac: '', switchPort: 0, id: 'u-tv' },
    ],
  },
};

const facts = surveyFacts(base, []);
const answered = blueprintFromAnswers({
  answers: { ...defaultAnswers(facts, t), goal: 'server', server: 'new', services: ['adguard', 'home-assistant'] },
  facts, presets: all, snapshot: base, t,
});
const resolved = answered.resolved;
const host = `10.0.1.${answered.blueprint.params['hostByte']}`;
const hostName = String(answered.blueprint.params['hostName']);
const stepIds = answered.plan.steps.map((s) => s.id);

check('every automated step is one the plan has',
  ['unifi-prep.dhcp', 'unifi-finish.reserve', 'unifi-finish.guests', 'unifi-finish.dns'].every((id) => stepIds.includes(id) && JOIN_AUTOMATED.has(id)),
  stepIds.filter((i) => i.startsWith('unifi')).join(', '));
check('and the cable and the installer are not among them',
  !JOIN_AUTOMATED.has('unifi-prep.port') && !JOIN_AUTOMATED.has('unifi-prep.install'));

/** A dry run as the guided path does it: the controller is on the same LAN. */
const review = (operations, snapshot) =>
  dryRun({ operations, snapshot: { id: snapshot.id, unifi: snapshot.unifi }, controllerHost: '10.0.1.1', live: null }, x);

/* ------------------------------------------------------------ DHCP range */

const pool = joinJob('unifi-prep.dhcp', resolved, base);
const poolOp = pool.operations[0];
check('range: one write, to the LAN found in the survey',
  pool.operations.length === 1 && poolOp.kind === 'unifi.network' && poolOp.matchField === '_id' && poolOp.matchValue === 'n0',
  JSON.stringify(pool));
check('range: starts one after the server, ends where it ended',
  poolOp?.desired.dhcpd_start === `10.0.1.${Number(answered.blueprint.params['hostByte']) + 1}` && poolOp?.desired.dhcpd_stop === '10.0.1.254',
  JSON.stringify(poolOp?.desired));
check('range: touches nothing but the range', JSON.stringify(poolOp?.managedFields) === '["dhcpd_start","dhcpd_stop"]');

const poolDiff = review(pool.operations, base);
check('range: allowed on the network the controller is reached through',
  poolDiff.blockers.length === 0 && poolDiff.diffs[0]?.verdict === 'update',
  JSON.stringify(poolDiff.diffs.map((d) => [d.verdict, d.blockedReason])));

// The exception is for the lease fields only.
const readdress = [{ ...poolOp, id: 'readdress', desired: { ip_subnet: '10.0.9.1/24' }, managedFields: ['ip_subnet'] }];
const readdressDiff = review(readdress, base);
check('range: re-addressing that same network is still refused',
  readdressDiff.diffs[0]?.verdict === 'conflict' && readdressDiff.diffs[0]?.blockedReason === x.managementNetwork,
  JSON.stringify(readdressDiff.diffs[0]));
const mixed = [{ ...poolOp, id: 'mixed', desired: { ...poolOp.desired, ip_subnet: '10.0.9.1/24' }, managedFields: [...poolOp.managedFields, 'ip_subnet'] }];
check('range: and so is a range change that carries a re-address with it',
  review(mixed, base).diffs[0]?.verdict === 'conflict');

// Somebody already narrowed it by hand: nothing to write, and it says so.
const narrowed = { ...base, id: 's2', unifi: { ...base.unifi, networks: [{ ...lan, dhcpStart: '10.0.1.100' }] } };
const narrowedJob = joinJob('unifi-prep.dhcp', resolved, narrowed);
check('range: already clear of the server reads as nothing to do',
  writableDiffs(review(narrowedJob.operations, narrowed)).length === 0 && narrowedJob.missing.length === 0);

// A survey from before the range was read.
const older = { ...base, id: 's3', unifi: { ...base.unifi, networks: [{ ...lan, dhcpStart: undefined, dhcpStop: undefined }] } };
const olderJob = joinJob('unifi-prep.dhcp', resolved, older);
check('range: an older survey asks for a new one rather than guessing',
  olderJob.operations.length === 0 && olderJob.missing[0]?.code === 'noPool');

// The LAN has gone since the survey: refused, not created.
const gone = { ...base, id: 's4', unifi: { ...base.unifi, networks: [{ ...lan, id: 'other' }] } };
const goneDiff = review(pool.operations, gone);
check('range: a network that went since is refused, not made again',
  goneDiff.diffs[0]?.verdict === 'conflict' && goneDiff.counts.create === 0, JSON.stringify(goneDiff.diffs[0]));

/* ----------------------------------------------------- the server's address */

const before = joinJob('unifi-finish.reserve', resolved, base);
check('reserve: a server UniFi has not seen is a missing fact, not a write',
  before.operations.length === 0 && before.missing[0]?.code === 'serverUnseen' && before.missing[0]?.host === host,
  JSON.stringify(before));

const server = { mac: 'BC:24:11:00:00:01', hostname: '', ip: host, network: 'Default', vlan: null, wired: true, apMac: '', oui: '', switchMac: '', switchPort: 0, id: 'u-pve', networkId: 'n0' };
const up = { ...base, id: 's5', unifi: { ...base.unifi, clients: [...base.unifi.clients, server] } };
const reserve = joinJob('unifi-finish.reserve', resolved, up);
const reserveOp = reserve.operations[0];
check('reserve: one update of the client at the server’s address',
  reserveOp?.kind === 'unifi.client' && reserveOp.matchValue === 'bc:24:11:00:00:01' &&
    reserveOp.desired.fixed_ip === host && reserveOp.desired.use_fixedip === true && reserveOp.desired.name === hostName,
  JSON.stringify(reserveOp));
check('reserve: and only the reservation fields',
  reserveOp?.managedFields.every((f) => ['name', 'use_fixedip', 'fixed_ip', 'network_id'].includes(f)));
const reserveDiff = review(reserve.operations, up);
check('reserve: the dry run updates that client and creates nothing',
  reserveDiff.diffs[0]?.verdict === 'update' && reserveDiff.diffs[0]?.existingId === 'u-pve' && reserveDiff.counts.create === 0,
  JSON.stringify(reserveDiff.diffs[0]));

const reservedAlready = { ...up, id: 's6', unifi: { ...up.unifi, clients: [base.unifi.clients[0], { ...server, name: hostName, useFixedip: true, fixedIp: host }] } };
check('reserve: one already made reads as nothing to do',
  writableDiffs(review(joinJob('unifi-finish.reserve', resolved, reservedAlready).operations, reservedAlready)).length === 0);

// A survey whose client ids were not read: say so.
const noIds = { ...up, id: 's7', unifi: { ...up.unifi, clients: [{ ...server, id: undefined }] } };
check('reserve: a survey without client ids asks for a new one',
  joinJob('unifi-finish.reserve', resolved, noIds).missing[0]?.code === 'noIds');

// And if the client vanished between survey and dry run, it is not invented.
const vanished = { ...up, id: 's8', unifi: { ...up.unifi, clients: [base.unifi.clients[0]] } };
const vanishedDiff = review(reserve.operations, vanished);
check('reserve: a client the controller no longer has is refused, never created',
  vanishedDiff.diffs[0]?.verdict === 'conflict' && vanishedDiff.counts.create === 0);

/* ------------------------------------------------------- the machines on it */

const guests = resolved.guests;
const adguard = guests.find((g) => g.moduleId === 'adguard');
const ha = guests.find((g) => g.moduleId === 'home-assistant');
check('the plan has the two machines asked for', !!adguard && !!ha, guests.map((g) => `${g.moduleId}:${g.vmid}`).join(', '));

const withMachines = {
  ...up,
  id: 's9',
  proxmox: {
    version: '8.2', nodes: [], storages: [], interfaces: [], disks: [], backupJobs: [], backupJobsReadable: true, backupFiles: [], certificates: [], updates: [], updatesReadable: true,
    guests: [
      { vmid: adguard.vmid, name: 'whatever', kind: 'lxc', node: 'pve', status: 'running', cpuCount: 1, memTotal: 0, diskTotal: 0, tags: '',
        nics: [{ name: 'net0', model: 'veth', mac: 'BC:24:11:AA:00:01', bridge: 'vmbr0', vlan: null, firewall: false }] },
    ],
  },
  unifi: {
    ...up.unifi,
    clients: [
      ...up.unifi.clients,
      // Found by MAC, although the name says nothing.
      { mac: 'bc:24:11:aa:00:01', hostname: 'ct-123', ip: '10.0.1.60', network: 'Default', vlan: null, wired: true, apMac: '', oui: '', switchMac: '', switchPort: 0, id: 'u-ag', networkId: 'n0' },
    ],
  },
};
const guestJob = joinJob('unifi-finish.guests', resolved, withMachines);
const agOp = guestJob.operations.find((o) => o.id === `join-reserve-${adguard.vmid}`);
check('guests: a machine is found by the MAC its configuration names',
  agOp?.matchValue === 'bc:24:11:aa:00:01' && agOp.desired.fixed_ip === '10.0.1.60', JSON.stringify(agOp));
check('guests: one not seen yet is listed as missing, and the rest still go',
  guestJob.missing.some((m) => m.code === 'guestUnseen' && m.vmid === ha.vmid) && guestJob.operations.length === 1,
  JSON.stringify(guestJob.missing));

/* ---------------------------------------------------------------- the DNS */

const dns = joinJob('unifi-finish.dns', resolved, withMachines);
check('dns: hands out AdGuard’s address, read from UniFi',
  dns.operations[0]?.desired.dhcpd_dns_1 === '10.0.1.60' && dns.operations[0]?.desired.dhcpd_dns_enabled === true,
  JSON.stringify(dns.operations[0]?.desired));
check('dns: asks for AdGuard to answer on 53 before it is offered',
  dns.probe?.host === '10.0.1.60' && dns.probe?.port === 53);
const dnsDiff = review(dns.operations, withMachines);
check('dns: allowed on the controller’s own network, as a lease change',
  dnsDiff.blockers.length === 0 && dnsDiff.diffs[0]?.verdict === 'update', JSON.stringify(dnsDiff.diffs[0]));
check('dns: before AdGuard is seen, nothing is written',
  joinJob('unifi-finish.dns', resolved, up).operations.length === 0);

/* -------------------------------------------------------------- otherwise */

check('a step this does not know gets no operations', joinJob('unifi-prep.port', resolved, up).operations.length === 0);
check('without a survey, the answer is that one is needed', joinJob('unifi-prep.dhcp', resolved, null).missing[0]?.code === 'noSurvey');

rmSync(OUT, { force: true });
if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log('\nall join-apply checks passed');
