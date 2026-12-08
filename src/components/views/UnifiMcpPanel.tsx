import { useCallback, useEffect, useState } from 'react';
import { Field } from '@/components/blueprint/bits';
import { useT } from '@/i18n';
import type { Palette } from '@/lib/palette';
import type { CopyApi } from '@/state/useAppState';
import { mcpMachine } from '@/survey/client';
import {
  desktopConfig,
  MCP_REPO,
  MCP_VERSION,
  mcpBlocker,
  mcpPlan,
  passwordCommand,
  PLUGIN_COMMANDS,
  pluginFields,
  UV_INSTALL,
  type McpAccess,
  type McpClient,
  type McpMachine,
} from '@/survey/mcp';
import type { Profile } from '@/survey/model';
import { Pill } from '../ui';

type T = ReturnType<typeof useT>;

/** A block of text to paste somewhere else, with its own copy link. */
function Snippet({
  text,
  copyKey,
  copy,
  t,
}: {
  text: string;
  copyKey: string;
  copy: CopyApi;
  t: T;
}) {
  return (
    <div style={{ border: '1px solid var(--line)', borderRadius: 6, marginTop: 7 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '4px 9px',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <button
          type="button"
          className="link"
          style={{ fontSize: 10 }}
          onClick={() => copy.copy(text, copyKey)}
        >
          {copy.label(copyKey, t.mcp.copy)}
        </button>
      </div>
      <pre
        className="mono"
        style={{
          margin: 0,
          padding: '9px 10px',
          fontSize: 10.5,
          lineHeight: 1.6,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-all',
          color: 'var(--text)',
        }}
      >
        {text}
      </pre>
    </div>
  );
}

/** One numbered step: a heading and what belongs under it. */
function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div style={{ paddingTop: 12, marginTop: 12, borderTop: '1px solid var(--line)' }}>
      <div style={{ fontSize: 11.5, fontWeight: 600, marginBottom: 6 }}>
        {n}. {title}
      </div>
      {children}
    </div>
  );
}

const hint = {
  fontSize: 10.5,
  color: 'var(--text3)',
  lineHeight: 1.55,
} as const;

/**
 * Connecting an AI assistant to this controller over MCP.
 *
 * Everything shown is derived from the profile and from what the native side
 * found on this machine; see `@/survey/mcp` for the rules it keeps. The panel
 * writes nothing anywhere: every step ends in something the user pastes, in a
 * place they can see, so nothing about their assistant changes behind them.
 */
export function UnifiMcpPanel({
  profile,
  palette,
  copy,
}: {
  profile: Profile;
  palette: Palette;
  copy: CopyApi;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState(profile.username);
  const [access, setAccess] = useState<McpAccess>('confirm');
  const [client, setClient] = useState<McpClient>('claude-code');
  const [machine, setMachine] = useState<McpMachine | null>(null);

  const look = useCallback(() => {
    void mcpMachine()
      .then(setMachine)
      .catch(() => setMachine(null));
  }, []);

  // Looked up once the panel is opened, not before: it is the only reason to.
  useEffect(() => {
    if (open) look();
  }, [open, look]);

  const blocker = mcpBlocker(profile, username);
  const plan = machine ? mcpPlan(profile, username, access, machine) : null;
  const key = (part: string) => `mcp:${profile.id}:${part}`;

  return (
    <div className="soft" style={{ marginTop: 10, marginLeft: 27, padding: '10px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, fontSize: 12, fontWeight: 600 }}>{t.mcp.title}</div>
        <button type="button" className="btn-ghost" onClick={() => setOpen(!open)}>
          {open ? t.mcp.close : t.mcp.open}
        </button>
      </div>

      {open ? (
        <div>
          <div className="pretty" style={{ ...hint, marginTop: 6 }}>
            {t.mcp.intro}
          </div>
          <div className="pretty" style={{ ...hint, marginTop: 6 }}>
            {t.mcp.server(MCP_VERSION)}
          </div>
          {/* Copied rather than linked: the shell has no way to hand a link
              to the browser, and a link that does nothing reads as broken. */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'baseline', marginTop: 4 }}>
            <span style={hint}>{t.mcp.source}:</span>
            <span className="mono" style={{ fontSize: 10, color: 'var(--text2)' }}>
              {MCP_REPO}
            </span>
            <button
              type="button"
              className="link"
              style={{ fontSize: 10 }}
              onClick={() => copy.copy(MCP_REPO, key('repo'))}
            >
              {copy.label(key('repo'), t.mcp.copy)}
            </button>
          </div>

          {blocker === 'notUnifi' || blocker === 'noCertificate' || blocker === 'noAddress' ? (
            <div
              className="pretty"
              style={{ ...hint, color: palette.warn, marginTop: 10 }}
            >
              {t.mcp.blocked[blocker]}
            </div>
          ) : (
            <>
              {profile.fingerprint ? (
                <div style={{ marginTop: 8 }}>
                  <Pill color={palette.ok} tight>
                    {t.mcp.pinned(
                      `${profile.fingerprint.slice(0, 8).toUpperCase()}…${profile.fingerprint
                        .slice(-4)
                        .toUpperCase()}`,
                    )}
                  </Pill>
                </div>
              ) : null}

              <Step n={1} title={t.mcp.stepAccess}>
                <div className="seg" role="radiogroup" aria-label={t.mcp.stepAccess}>
                  {(['confirm', 'read'] as const).map((a) => (
                    <button
                      key={a}
                      type="button"
                      role="radio"
                      className="seg__btn"
                      aria-checked={access === a}
                      onClick={() => setAccess(a)}
                    >
                      <span className="seg__label">
                        {a === 'confirm' ? t.mcp.accessConfirm : t.mcp.accessRead}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="pretty" style={{ ...hint, marginTop: 6 }}>
                  {access === 'confirm' ? t.mcp.accessConfirmHint : t.mcp.accessReadHint}
                </div>
                <div className="pretty" style={{ ...hint, marginTop: 4 }}>
                  {t.mcp.deleteNever}
                </div>
              </Step>

              <Step n={2} title={t.mcp.stepAccount}>
                <div className="pretty" style={hint}>
                  {t.mcp.accountHint}
                </div>
                {!profile.username ? (
                  <div className="pretty" style={{ ...hint, color: palette.warn, marginTop: 4 }}>
                    {t.mcp.apiKeyNote}
                  </div>
                ) : null}
                <div style={{ marginTop: 8, maxWidth: 320 }}>
                  <Field label={t.mcp.username}>
                    <input
                      className="input input--mono"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </Field>
                </div>
                {blocker === 'noUsername' ? (
                  <div className="pretty" style={{ ...hint, color: palette.warn, marginTop: 4 }}>
                    {t.mcp.blocked.noUsername}
                  </div>
                ) : null}
              </Step>

              <Step n={3} title={t.mcp.stepUv}>
                {machine?.uvx ? (
                  <div className="mono" style={{ fontSize: 10, color: palette.ok }}>
                    {t.mcp.uvFound(machine.uvx)}
                  </div>
                ) : (
                  <>
                    <div className="pretty" style={hint}>
                      {t.mcp.uvMissing}
                    </div>
                    <Snippet text={UV_INSTALL} copyKey={key('uv')} copy={copy} t={t} />
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{ marginTop: 7 }}
                      onClick={look}
                    >
                      {t.mcp.uvRecheck}
                    </button>
                  </>
                )}
              </Step>

              {plan ? (
                <>
                  <Step n={4} title={t.mcp.stepPassword}>
                    <div className="pretty" style={hint}>
                      {t.mcp.passwordHint}
                    </div>
                    <Snippet
                      text={passwordCommand(plan, t.mcp.passwordPrompt)}
                      copyKey={key('password')}
                      copy={copy}
                      t={t}
                    />
                    <div className="mono" style={{ ...hint, fontSize: 9.5, marginTop: 5 }}>
                      {t.mcp.passwordFile}: {plan.passwordFile}
                    </div>
                  </Step>

                  <Step n={5} title={t.mcp.stepClient}>
                    <div className="seg" role="radiogroup" aria-label={t.mcp.stepClient}>
                      {(['claude-code', 'claude-desktop'] as const).map((c) => (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          className="seg__btn"
                          aria-checked={client === c}
                          onClick={() => setClient(c)}
                        >
                          <span className="seg__label">
                            {c === 'claude-code' ? t.mcp.claudeCode : t.mcp.claudeDesktop}
                          </span>
                        </button>
                      ))}
                    </div>

                    {client === 'claude-code' ? (
                      <div style={{ marginTop: 8 }}>
                        <div className="pretty" style={hint}>
                          {t.mcp.codeHint}
                        </div>
                        <Snippet
                          text={PLUGIN_COMMANDS.join('\n')}
                          copyKey={key('plugin')}
                          copy={copy}
                          t={t}
                        />
                        <table className="dtable" style={{ marginTop: 8 }}>
                          <thead>
                            <tr>
                              <th>{t.mcp.field}</th>
                              <th>{t.mcp.value}</th>
                              <th />
                            </tr>
                          </thead>
                          <tbody>
                            {pluginFields(plan).map(([field, value]) => (
                              <tr key={field}>
                                <td>{field}</td>
                                <td className="mono" style={{ wordBreak: 'break-all' }}>
                                  {value}
                                </td>
                                <td>
                                  <button
                                    type="button"
                                    className="link"
                                    style={{ fontSize: 10 }}
                                    onClick={() => copy.copy(value, key(`field:${field}`))}
                                  >
                                    {copy.label(key(`field:${field}`), t.mcp.copy)}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div style={{ marginTop: 8 }}>
                        <div className="pretty" style={hint}>
                          {t.mcp.desktopHint(machine?.desktopConfig ?? '')}
                        </div>
                        <Snippet
                          text={desktopConfig(plan, machine?.uvx ?? null)}
                          copyKey={key('desktop')}
                          copy={copy}
                          t={t}
                        />
                      </div>
                    )}
                    <div className="pretty" style={{ ...hint, marginTop: 7 }}>
                      {t.mcp.restart}
                    </div>
                  </Step>

                  <Step n={6} title={t.mcp.stepTry}>
                    <div className="pretty" style={hint}>
                      {t.mcp.tryHint}
                    </div>
                    <ul style={{ ...hint, margin: '5px 0 0', paddingLeft: 18 }}>
                      {t.mcp.tryPrompts.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </Step>
                </>
              ) : null}
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
