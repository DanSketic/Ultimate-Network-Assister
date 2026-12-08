/*
 * What the UniFi MCP setup hands to an AI assistant.
 *
 * The configuration it writes gives a language model a path to change a
 * network, so the promises the panel makes out loud are measured here rather
 * than trusted:
 *
 *   - nothing is produced for a controller whose certificate was never
 *     accepted, and what is produced is pinned to exactly that certificate;
 *   - deleting (which on this server also covers blocking, rebooting and
 *     revoking) is off in every mode, and every change goes through confirm;
 *   - "read only" really sets both write gates off;
 *   - no password ever appears in the output — the builder takes none, and
 *     the configuration names a file instead;
 *   - the server version is pinned, and the same everywhere it is written;
 *   - the PowerShell line survives a path with an apostrophe in it;
 *   - and both dictionaries can say all of it.
 */
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { rmSync } from 'node:fs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url)).replace(/\\/g, '/').replace(/\/$/, '');
const OUT = join(tmpdir(), 'unifi-mcp-' + process.pid + '.mjs').replace(/\\/g, '/');

await build({
  stdin: {
    contents: `export * from '${ROOT}/src/survey/mcp';
               export { dict } from '${ROOT}/src/i18n/index';`,
    resolveDir: ROOT,
    loader: 'ts',
  },
  bundle: true, format: 'esm', outfile: OUT, platform: 'neutral',
  alias: { '@': `${ROOT}/src` }, logLevel: 'error',
  define: { __APP_VERSION__: '"0.0.0"' },
});
const {
  mcpPlan, mcpBlocker, desktopConfig, pluginFields, passwordCommand, colonFingerprint,
  MCP_PACKAGE, MCP_VERSION, PLUGIN_COMMANDS, dict,
} = await import(`file://${OUT}`);

let failures = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name}${detail ? '   ' + detail : ''}`);
  if (!ok) failures += 1;
};

const HEX = '6662b5879511e06e8999a8a235d848113e942c9124f211511b16466ee2995f26';
const profile = (over = {}) => ({
  id: 'unifi-abc', kind: 'unifi', label: 'UniFi', baseUrl: 'https://192.168.1.2',
  username: 'admin', site: '', fingerprint: HEX,
  sshEnabled: false, sshHost: '', sshPort: 0, sshUsername: '', sshAuthMethod: '',
  sshFingerprint: null, flavour: '', createdAt: '', lastRun: null, ...over,
});
const machine = { secretDir: 'C:\\Users\\Dan\\AppData\\Local\\UniFi-MCP' };
const env = (plan) => Object.fromEntries(plan.env);

/* ------------------------------------------------- pinned, or nothing */

check('no plan for a controller whose certificate was never accepted',
  mcpPlan(profile({ fingerprint: null }), 'admin', 'confirm', machine) === null &&
  mcpBlocker(profile({ fingerprint: null }), 'admin') === 'noCertificate');
check('no plan for a Proxmox profile',
  mcpPlan(profile({ kind: 'proxmox' }), 'admin', 'confirm', machine) === null);
check('no plan without a local account name',
  mcpBlocker(profile(), '  ') === 'noUsername');

const plan = mcpPlan(profile(), 'admin', 'confirm', machine);
check('the pin is the certificate accepted here, byte for byte',
  env(plan).UNIFI_NETWORK_SSL_FINGERPRINT.replace(/:/g, '').toLowerCase() === HEX,
  env(plan).UNIFI_NETWORK_SSL_FINGERPRINT.slice(0, 11));
check('in the form the server documents', /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(plan.fingerprint));
check('a fingerprint already in that form passes through unchanged',
  colonFingerprint(plan.fingerprint) === plan.fingerprint);

/* --------------------------------------------- what it may do */

const read = mcpPlan(profile(), 'admin', 'read', machine);
const plans = { confirm: plan, read };
for (const [mode, p] of Object.entries(plans)) {
  const e = env(p);
  check(`${mode}: delete is off`, e.UNIFI_POLICY_NETWORK_DELETE === 'false');
  check(`${mode}: every change goes through confirm`, e.UNIFI_NETWORK_TOOL_PERMISSION_MODE === 'confirm');
  const fields = Object.fromEntries(pluginFields(p));
  check(`${mode}: and the plugin dialog is told the same`,
    fields['Allow delete'] === 'false' && fields['Permission mode'] === 'confirm');
}
check('read only sets both write gates off',
  env(read).UNIFI_POLICY_NETWORK_CREATE === 'false' && env(read).UNIFI_POLICY_NETWORK_UPDATE === 'false');
check('changes-with-confirmation opens create and update, and nothing else',
  env(plan).UNIFI_POLICY_NETWORK_CREATE === 'true' && env(plan).UNIFI_POLICY_NETWORK_UPDATE === 'true');
check('nothing anywhere switches confirmation off',
  !JSON.stringify([plan, read]).includes('bypass'));

/* ------------------------------------------- no password, anywhere */

const everything = [
  desktopConfig(plan, 'C:\\Users\\Dan\\.local\\bin\\uvx.exe'),
  JSON.stringify(pluginFields(plan)),
  passwordCommand(plan, 'Password'),
].join('\n');
check('the configuration names a password file', env(plan).UNIFI_NETWORK_PASSWORD_FILE === plan.passwordFile);
check('and carries no password variable of its own',
  !plan.env.some(([k]) => k === 'UNIFI_NETWORK_PASSWORD' || k === 'UNIFI_PASSWORD'));
check('the password file sits in the folder the machine gave',
  plan.passwordFile.startsWith(machine.secretDir + '\\') && plan.passwordFile.endsWith('.password'));
check('a profile id cannot steer the file out of that folder',
  mcpPlan(profile({ id: '..\\..\\evil' }), 'admin', 'confirm', machine).passwordFile
    .slice(machine.secretDir.length + 1).match(/[\\/]/) === null);
check('the password line reads without echo and locks the file to the account',
  everything.includes('-AsSecureString') && everything.includes('/inheritance:r'));

/* ------------------------------------------------- the right controller */

check('host and port come from the profile',
  plan.host === '192.168.1.2' && plan.port === 443 &&
  mcpPlan(profile({ baseUrl: 'https://10.0.0.1:8443' }), 'admin', 'confirm', machine).port === 8443);
check('an empty site means the default site', plan.site === 'default');
check('a named site is kept', mcpPlan(profile({ site: 'home' }), 'admin', 'confirm', machine).site === 'home');

/* ------------------------------------------------- pinned release */

const desktop = JSON.parse(desktopConfig(plan, 'C:\\Users\\Dan\\.local\\bin\\uvx.exe'));
const server = desktop.mcpServers['unifi-network'];
check('Claude Desktop runs an exact release, not the latest',
  server.args.join(' ') === `${MCP_PACKAGE}==${MCP_VERSION}` && /^\d+\.\d+\.\d+$/.test(MCP_VERSION));
check('through uvx at its absolute path when known', server.command.endsWith('uvx.exe'));
check('and by name when not', JSON.parse(desktopConfig(plan, null)).mcpServers['unifi-network'].command === 'uvx');
check('the desktop entry carries the same environment as the plan',
  JSON.stringify(server.env) === JSON.stringify(env(plan)));
check('the plugin commands name the upstream marketplace',
  PLUGIN_COMMANDS[0].includes('sirkirby/unifi-mcp') && PLUGIN_COMMANDS[1].startsWith('/plugin install'));

/* -------------------------------------------------- quoting */

const odd = mcpPlan(profile(), 'admin', 'confirm', { secretDir: "C:\\Users\\O'Brien\\AppData\\Local\\UniFi-MCP" });
const line = passwordCommand(odd, "It's the password");
check('an apostrophe in the path is doubled, not left to end the string',
  line.includes("O''Brien") && !/[^']'Brien/.test(line));
check('and in the prompt too', line.includes("It''s the password"));

/* ------------------------------------------------ both languages */

for (const lang of ['hu', 'en']) {
  const t = dict(lang);
  const keys = ['title', 'intro', 'stepAccess', 'stepAccount', 'stepUv', 'stepPassword', 'stepClient', 'stepTry', 'deleteNever', 'passwordHint'];
  const missing = keys.filter((k) => !t.mcp[k]);
  check(`${lang}: the panel's wording is there`, missing.length === 0, missing.join(','));
  check(`${lang}: every blocker can be explained`,
    ['notUnifi', 'noCertificate', 'noAddress', 'noUsername'].every((b) => Boolean(t.mcp.blocked[b])));
  check(`${lang}: and the version is named`, t.mcp.server(MCP_VERSION).includes(MCP_VERSION));
}

rmSync(OUT, { force: true });
console.log(failures === 0 ? '\nOK' : `\n${failures} FAILED`);
process.exit(failures === 0 ? 0 : 1);
