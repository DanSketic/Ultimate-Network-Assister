/*
 * Connecting an AI assistant to the UniFi controller, through an MCP server.
 *
 * The server is not ours: it is the community `unifi-network-mcp`
 * (github.com/sirkirby/unifi-mcp), which talks to the console directly and
 * asks before every change. What this module adds is the part a novice gets
 * wrong, worked out from what the app already knows about the controller:
 *
 *   - the address, port and site come from the profile, not from memory;
 *   - the certificate is pinned to the one accepted here, so the assistant
 *     trusts exactly what the user already checked — and no configuration is
 *     produced at all for a profile whose certificate was never accepted,
 *     because the alternative is a server with verification switched off;
 *   - deleting is never allowed, whatever is chosen, and every change goes
 *     through the server's own preview-then-confirm;
 *   - the password never passes through the app. It goes into a file the
 *     user writes from their own terminal, readable by their account only,
 *     and the configuration names the file. Nothing here takes a password as
 *     input, so nothing here can leak one.
 */
import type { Profile } from './model';
import { apiSocket } from './reach';

/**
 * The exact server release the configuration runs.
 *
 * Pinned, not `@latest`: a server that can change the network should change
 * only when someone decides it should. This is the release the upstream Claude
 * Code plugin pins, so both routes run the same code.
 */
export const MCP_PACKAGE = 'unifi-network-mcp';
export const MCP_VERSION = '0.53.2';
export const MCP_REPO = 'https://github.com/sirkirby/unifi-mcp';
/** The name the server is registered under in the assistant's configuration. */
export const MCP_NAME = 'unifi-network';

/** How much the assistant may do. Deleting is not on the list for either. */
export type McpAccess = 'read' | 'confirm';

export type McpClient = 'claude-code' | 'claude-desktop';

/** What the native side found out about this machine. */
export interface McpMachine {
  /** Absolute path of `uvx`, or null when uv is not installed. */
  uvx: string | null;
  /** Where the password file is put: under the user's local app data. */
  secretDir: string;
  /** Where Claude Desktop keeps its configuration. */
  desktopConfig: string;
}

export type McpBlocker =
  /** Not a UniFi profile — the server reads UniFi Network only. */
  | 'notUnifi'
  /** The certificate was never accepted, so there is nothing to pin to. */
  | 'noCertificate'
  /** The profile's address cannot be read as a host and a port. */
  | 'noAddress'
  /** No local account name: a change needs a session, not an API key. */
  | 'noUsername';

export interface McpPlan {
  host: string;
  port: number;
  site: string;
  /** SHA-256 of the accepted certificate, colon-separated as openssl prints it. */
  fingerprint: string;
  username: string;
  access: McpAccess;
  /** Absolute path of the password file. */
  passwordFile: string;
  /** The server's environment, in the order it is shown. */
  env: [string, string][];
}

/** Colon-separated upper-case hex, the form the server's docs show. */
export function colonFingerprint(hex: string): string {
  const clean = hex.replace(/[^0-9a-f]/gi, '').toUpperCase();
  return (clean.match(/.{1,2}/g) ?? []).join(':');
}

/** A file name that stays a file name whatever the profile id holds. */
function fileStem(id: string): string {
  return id.replace(/[^a-z0-9._-]/gi, '_') || 'unifi';
}

/**
 * Joins a directory and a file name with the directory's own separator, so a
 * Windows path stays a Windows path in the configuration.
 */
function joinPath(dir: string, name: string): string {
  const sep = dir.includes('\\') ? '\\' : '/';
  return `${dir.replace(/[\\/]+$/, '')}${sep}${name}`;
}

/** Why a plan cannot be made for this profile yet, or null when it can. */
export function mcpBlocker(profile: Profile, username: string): McpBlocker | null {
  if (profile.kind !== 'unifi') return 'notUnifi';
  if (!profile.fingerprint) return 'noCertificate';
  if (!apiSocket(profile)) return 'noAddress';
  if (!username.trim()) return 'noUsername';
  return null;
}

export function mcpPlan(
  profile: Profile,
  username: string,
  access: McpAccess,
  machine: Pick<McpMachine, 'secretDir'>,
): McpPlan | null {
  if (mcpBlocker(profile, username)) return null;
  const socket = apiSocket(profile);
  if (!socket || !profile.fingerprint) return null;

  const fingerprint = colonFingerprint(profile.fingerprint);
  const passwordFile = joinPath(machine.secretDir, `${fileStem(profile.id)}.password`);
  const writes = access === 'confirm' ? 'true' : 'false';

  return {
    host: socket.host,
    port: socket.port,
    site: profile.site.trim() || 'default',
    fingerprint,
    username: username.trim(),
    access,
    passwordFile,
    env: [
      ['UNIFI_NETWORK_HOST', socket.host],
      ['UNIFI_NETWORK_PORT', String(socket.port)],
      ['UNIFI_NETWORK_SITE', profile.site.trim() || 'default'],
      // A pin overrides the verify flag on the server's side; both are set so
      // the configuration reads the same as what it does.
      ['UNIFI_NETWORK_SSL_FINGERPRINT', fingerprint],
      ['UNIFI_NETWORK_VERIFY_SSL', 'false'],
      ['UNIFI_NETWORK_USERNAME', username.trim()],
      ['UNIFI_NETWORK_PASSWORD_FILE', passwordFile],
      // Every change is shown first and runs only on a second, confirmed call.
      ['UNIFI_NETWORK_TOOL_PERMISSION_MODE', 'confirm'],
      ['UNIFI_POLICY_NETWORK_CREATE', writes],
      ['UNIFI_POLICY_NETWORK_UPDATE', writes],
      // Delete also covers block, reboot and revoke on this server. None of
      // them is undone by the next call, so none is offered.
      ['UNIFI_POLICY_NETWORK_DELETE', 'false'],
    ],
  };
}

/**
 * The entry for Claude Desktop's `claude_desktop_config.json`, as a whole
 * file: pasted into an empty file it is complete, and an existing file needs
 * only the inner `unifi-network` block moved across.
 */
export function desktopConfig(plan: McpPlan, uvx: string | null): string {
  return JSON.stringify(
    {
      mcpServers: {
        [MCP_NAME]: {
          // The absolute path when it is known: Claude Desktop started from the
          // Start menu does not always see a PATH changed after it was opened.
          command: uvx ?? 'uvx',
          args: [`${MCP_PACKAGE}==${MCP_VERSION}`],
          env: Object.fromEntries(plan.env),
        },
      },
    },
    null,
    2,
  );
}

/**
 * The fields of the upstream Claude Code plugin's setup dialog, in its order,
 * with what goes in each. The plugin stores them as its options.
 */
export function pluginFields(plan: McpPlan): [string, string][] {
  const writes = plan.access === 'confirm' ? 'true' : 'false';
  return [
    ['Host', plan.host],
    ['Username', plan.username],
    ['Password file', plan.passwordFile],
    ['Port', String(plan.port)],
    ['Site', plan.site],
    ['Verify SSL', 'false'],
    ['Certificate fingerprint', plan.fingerprint],
    ['Allow create', writes],
    ['Allow update', writes],
    ['Allow delete', 'false'],
    ['Permission mode', 'confirm'],
  ];
}

export const PLUGIN_COMMANDS = [
  '/plugin marketplace add sirkirby/unifi-mcp',
  '/plugin install unifi-network@unifi-plugins',
] as const;

/** A PowerShell single-quoted literal: the only escape is a doubled quote. */
function psLiteral(text: string): string {
  return `'${text.replace(/'/g, "''")}'`;
}

/**
 * One PowerShell line that asks for the password without echoing it, writes
 * it to the file, and leaves the file readable by the current account only.
 *
 * It runs in the user's own terminal: the password goes from the keyboard to
 * the file and is never seen by this application.
 */
export function passwordCommand(plan: McpPlan, prompt: string): string {
  const file = psLiteral(plan.passwordFile);
  const dir = psLiteral(plan.passwordFile.replace(/[\\/][^\\/]*$/, ''));
  return [
    `$p = Read-Host ${psLiteral(prompt)} -AsSecureString`,
    `New-Item -ItemType Directory -Force ${dir} | Out-Null`,
    `[IO.File]::WriteAllText(${file}, [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($p)))`,
    // Inheritance off and one grant: the file is the account's alone.
    `icacls ${file} /inheritance:r /grant:r "$([Security.Principal.WindowsIdentity]::GetCurrent().Name):(R,W)" | Out-Null`,
  ].join('; ');
}

/** The documented way to install uv on Windows. */
export const UV_INSTALL = 'winget install --id=astral-sh.uv -e';
