import type { ResolvedBlueprint } from '@/blueprint/model';
import { joinFacts, slug } from '@/blueprint/plan';
import type { SurveySnapshot, UnifiClient, UnifiNetwork } from '@/survey/model';
import type { ApplyOperation } from './model';

/*
 * The UniFi half of a server joining a network, as writes.
 *
 * The plan says these steps in the controller's own screens, for a person.
 * Four of them are a handful of fields on objects the controller already has:
 * where the DHCP range starts, which DNS server it names, and a name and a
 * reservation on a machine it has already seen. Those are compiled here into
 * the same operations the rest of the write path takes, so they go through the
 * same backup, the same dry run and the same undo — nothing here talks to the
 * controller, and nothing here is a new way to.
 *
 * What stays a person's job, and why:
 *
 *   - the cable and the switch port. Pointing a physical port at a network is a
 *     write to the device, and on the wrong port it cuts the controller off with
 *     no way back from inside the app. A stock port already carries the LAN, so
 *     the step is almost always "plug it in here";
 *   - the installer, which erases a disk and runs on the machine's own screen.
 *
 * Every value is read from the survey, never assumed: the range as the
 * controller holds it now, the server by the address it actually answers on,
 * the machines by the MAC their configuration names. Where the survey has not
 * seen something yet, the answer is what is missing, not a guess.
 */

/** The plan steps this can do. */
export const JOIN_AUTOMATED = new Set([
  'unifi-prep.dhcp',
  'unifi-finish.reserve',
  'unifi-finish.guests',
  'unifi-finish.dns',
]);

/** Why a step cannot be done from here yet. The words live in the view. */
export type JoinMissing =
  | { code: 'noSurvey' }
  | { code: 'noLan'; lan: string }
  | { code: 'noPool' }
  | { code: 'noRoom' }
  | { code: 'serverUnseen'; host: string }
  | { code: 'noIds' }
  | { code: 'noServerSurvey' }
  | { code: 'guestUnseen'; name: string; vmid: number }
  | { code: 'noAdguard' };

export interface JoinJob {
  operations: ApplyOperation[];
  missing: JoinMissing[];
  /**
   * An address that has to answer before the write is offered.
   *
   * Only DNS has one: pointing every lease at a DNS server that is not
   * listening takes name resolution away from the whole house at its next
   * renewal. Checked by the view, natively, right before it offers the button.
   */
  probe?: { host: string; port: number };
}

const lastByte = (ip: string | undefined): number => Number((ip ?? '').split('.')[3]);
const prefixOf = (ip: string): string => ip.split('.').slice(0, 3).join('.');

/** The LAN the server joins: by the name the interview recorded, else by range. */
function lanOf(networks: UnifiNetwork[], name: string, base: string): UnifiNetwork | undefined {
  return (
    networks.find((n) => n.name === name) ??
    networks.find((n) => n.vlan == null && n.subnet.startsWith(`${base}.`))
  );
}

function reservation(
  id: string,
  label: string,
  moduleId: string,
  client: UnifiClient,
  name: string,
  address: string,
  networkId: string,
): ApplyOperation {
  return {
    id,
    kind: 'unifi.client',
    label,
    moduleId,
    // The MAC is what the controller files a client under, and it does not
    // change when a machine is renamed or moves address.
    matchField: 'mac',
    matchValue: client.mac.toLowerCase(),
    desired: { name, use_fixedip: true, fixed_ip: address, network_id: networkId },
    createOnly: {},
    managedFields: ['name', 'use_fixedip', 'fixed_ip', 'network_id'],
  };
}

/** The guest's UniFi client: by the MACs its configuration names, else by name. */
function clientOfGuest(
  snapshot: SurveySnapshot,
  vmid: number,
  name: string,
): UnifiClient | undefined {
  const clients = snapshot.unifi?.clients ?? [];
  const pve = snapshot.proxmox?.guests.find((g) => g.vmid === vmid);
  const macs = new Set((pve?.nics ?? []).map((n) => n.mac.toLowerCase()).filter(Boolean));
  if (macs.size > 0) {
    const byMac = clients.find((c) => macs.has(c.mac.toLowerCase()));
    if (byMac) return byMac;
  }
  const wanted = slug(name);
  return clients.find((c) => c.hostname.toLowerCase() === wanted || (c.name ?? '').toLowerCase() === wanted);
}

/** The operations for one plan step, or what stands in their way. */
export function joinJob(
  stepId: string,
  resolved: ResolvedBlueprint,
  snapshot: SurveySnapshot | null,
): JoinJob {
  const none = (...missing: JoinMissing[]): JoinJob => ({ operations: [], missing });
  const unifi = snapshot?.unifi;
  if (!snapshot || !unifi) return none({ code: 'noSurvey' });

  const j = joinFacts(resolved);
  const lan = lanOf(unifi.networks, j.lan, j.base);
  if (!lan) return none({ code: 'noLan', lan: j.lan });

  switch (stepId) {
    case 'unifi-prep.dhcp': {
      // The range as the controller holds it now, not as it was when the
      // questions were answered: someone may have changed it since.
      if (!lan.dhcpStart || !lan.dhcpStop) return none({ code: 'noPool' });
      const start = lastByte(lan.dhcpStart);
      const stop = lastByte(lan.dhcpStop);
      if (!Number.isFinite(start) || !Number.isFinite(stop)) return none({ code: 'noPool' });
      const inside = j.hostByte >= start && j.hostByte <= stop;
      const from = inside ? j.hostByte + 1 : start;
      if (from > stop) return none({ code: 'noRoom' });
      const prefix = prefixOf(lan.dhcpStart);
      return {
        operations: [
          {
            id: 'join-pool',
            kind: 'unifi.network',
            label: `${lan.name} · DHCP`,
            moduleId: 'unifi-prep',
            matchField: '_id',
            matchValue: lan.id,
            desired: { dhcpd_start: `${prefix}.${from}`, dhcpd_stop: lan.dhcpStop },
            createOnly: {},
            managedFields: ['dhcpd_start', 'dhcpd_stop'],
          },
        ],
        missing: [],
      };
    }

    case 'unifi-finish.reserve': {
      const client = unifi.clients.find((c) => c.ip === j.host);
      if (!client) return none({ code: 'serverUnseen', host: j.host });
      if (!client.id) return none({ code: 'noIds' });
      return {
        operations: [
          reservation('join-reserve-host', j.hostName, 'unifi-finish', client, j.hostName, j.host, client.networkId || lan.id),
        ],
        missing: [],
      };
    }

    case 'unifi-finish.guests': {
      const operations: ApplyOperation[] = [];
      const missing: JoinMissing[] = [];
      if (!snapshot.proxmox) missing.push({ code: 'noServerSurvey' });
      for (const g of resolved.guests) {
        const client = clientOfGuest(snapshot, g.vmid, g.name);
        if (!client || !client.ip) {
          missing.push({ code: 'guestUnseen', name: g.name, vmid: g.vmid });
          continue;
        }
        if (!client.id) {
          if (!missing.some((m) => m.code === 'noIds')) missing.push({ code: 'noIds' });
          continue;
        }
        operations.push(
          reservation(`join-reserve-${g.vmid}`, g.name, 'unifi-finish', client, slug(g.name), client.ip, client.networkId || lan.id),
        );
      }
      return { operations, missing };
    }

    case 'unifi-finish.dns': {
      const adguard = resolved.guests.find((g) => g.moduleId === 'adguard');
      if (!adguard) return none({ code: 'noAdguard' });
      const client = clientOfGuest(snapshot, adguard.vmid, adguard.name);
      if (!client || !client.ip) {
        return none({ code: 'guestUnseen', name: adguard.name, vmid: adguard.vmid });
      }
      return {
        operations: [
          {
            id: 'join-dns',
            kind: 'unifi.network',
            label: `${lan.name} · DNS`,
            moduleId: 'unifi-finish',
            matchField: '_id',
            matchValue: lan.id,
            desired: { dhcpd_dns_enabled: true, dhcpd_dns_1: client.ip },
            createOnly: {},
            managedFields: ['dhcpd_dns_enabled', 'dhcpd_dns_1'],
          },
        ],
        missing: [],
        probe: { host: client.ip, port: 53 },
      };
    }

    default:
      return none();
  }
}
