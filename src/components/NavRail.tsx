import type { ViewId } from '@/config';
import { useT } from '@/i18n';
import { vars } from '@/lib/css';
import { tint } from '@/lib/palette';
import { CaretIcon, NavIcon } from './icons';

/** Design order differs from VIEWS: the topology map is the landing view. */
const NAV_ORDER: ViewId[] = [
  'guided',
  'overview',
  'topology',
  'survey',
  'advice',
  'backup',
  'planner',
  'ssh',
  'kb',
  'settings',
];

/**
 * What somebody new to this sees.
 *
 * The guided path, the map, the overview and the backups: what a person who
 * knows their equipment but not the craft comes for. The survey, the planner,
 * the SSH console and the rest are the expert's tools — one switch away, and
 * still reachable from the guided path when it sends somebody there.
 */
const SIMPLE: ReadonlySet<ViewId> = new Set<ViewId>(['guided', 'overview', 'topology', 'backup', 'settings']);

export function NavRail({
  view,
  accent,
  advanced,
  onSelect,
  onAdvanced,
}: {
  view: ViewId;
  accent: string;
  advanced: boolean;
  onSelect: (view: ViewId) => void;
  onAdvanced: (on: boolean) => void;
}) {
  const t = useT();
  // The view on screen stays in the list even when it is an expert one, so a
  // link from the guided path never leaves the navigation pointing nowhere.
  const shown = NAV_ORDER.filter((id) => advanced || SIMPLE.has(id) || id === view);

  return (
    <nav className="navrail" aria-label={t.nav.label}>
      {shown.map((id) => {
        const active = view === id;
        return (
          <button
            key={id}
            type="button"
            className="nav-item"
            aria-current={active ? 'page' : undefined}
            style={vars({
              '--nav-bg': active ? tint(accent, '1f') : 'transparent',
              '--nav-fg': active ? accent : 'var(--text2)',
            })}
            onClick={() => onSelect(id)}
          >
            <NavIcon view={id} />
            <span className="nav-item__label">
              {t.nav[id].map((line, i) => (
                <span key={line}>
                  {i > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </span>
          </button>
        );
      })}
      <button
        type="button"
        className="nav-item"
        style={{ marginTop: 'auto', ...vars({ '--nav-fg': 'var(--text3)' }) }}
        aria-pressed={advanced}
        title={advanced ? t.nav.simpleHint : t.nav.advancedHint}
        onClick={() => onAdvanced(!advanced)}
      >
        <CaretIcon flipped={advanced} />
        <span className="nav-item__label">
          {(advanced ? t.nav.simple : t.nav.advanced).map((line, i) => (
            <span key={line}>
              {i > 0 ? <br /> : null}
              {line}
            </span>
          ))}
        </span>
      </button>
    </nav>
  );
}
