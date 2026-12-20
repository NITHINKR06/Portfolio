import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, FocusEvent, MouseEvent, PointerEvent } from 'react';
import {
  ARCHIVE_PROJECTS,
  AREAS,
  type ArchiveAreaKey,
  type ArchiveProject,
} from './projects';
import './ProjectsArchive.css';

/*
  Projects archive: "big type + hover preview".

  Two modes, picked by what the device can do (not only screen width):
  - Pointer mode (mouse or trackpad, at least 900px wide): huge names in a list.
    Hovering a name turns it red and slides it right, fades the other names,
    and a tilted preview card follows the cursor. Clicking opens the project.
  - Touch mode (phones, tablets, narrow windows): tapping a name expands its
    preview card in place (accordion). The card has "Read the details"
    plus GitHub and live-site buttons.
*/

const HOVER_QUERY =
  '(min-width: 900px) and (any-pointer: fine), (min-width: 900px) and (pointer: none)';
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function useMedia(query: string, fallback: boolean): boolean {
  const get = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(query).matches
      : fallback;
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

const pad = (n: number) => String(n).padStart(2, '0');

export interface ProjectsArchiveProps {
  projects?: ArchiveProject[];
  areas?: Record<ArchiveAreaKey, string>;
  onOpen?: (project: ArchiveProject) => void;
  onBack?: () => void;
  backHref?: string;
  backLabel?: string;
  embedded?: boolean;
}

export default function ProjectsArchive({
  projects = ARCHIVE_PROJECTS,
  areas = AREAS,
  onOpen,
  onBack,
  backHref = '/#projects',
  backLabel = 'Go back',
  embedded = false,
}: ProjectsArchiveProps) {
  const pointerQuery = useMedia(HOVER_QUERY, true);
  const pointerMode = !embedded && pointerQuery;
  const reducedMotion = useMedia(REDUCED_QUERY, false);

  const [area, setArea] = useState<'all' | ArchiveAreaKey>('all');
  const [active, setActive] = useState<string | null>(null);
  const [peek, setPeek] = useState<ArchiveProject | null>(null);
  const [open, setOpen] = useState<string | null>(projects[0]?.n ?? null);

  const list = useMemo(
    () => projects.filter((p) => area === 'all' || p.area === area),
    [projects, area],
  );

  const filters = useMemo(
    () => [
      { id: 'all' as const, label: 'All', count: projects.length },
      ...(Object.entries(areas) as [ArchiveAreaKey, string][]).map(([id, label]) => ({
        id,
        label,
        count: projects.filter((p) => p.area === id).length,
      })),
    ],
    [projects, areas],
  );

  const pickArea = (id: 'all' | ArchiveAreaKey) => {
    setArea(id);
    setActive(null);
  };

  /* ---------- floating preview that follows the cursor ---------- */

  const listRef = useRef<HTMLDivElement | null>(null);
  const peekRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const snapNext = useRef(true);

  const paint = useCallback(() => {
    const el = peekRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;
  }, []);

  const loop = useCallback(() => {
    const ease = reducedMotion ? 1 : 0.16;
    const c = current.current;
    const t = target.current;
    c.x += (t.x - c.x) * ease;
    c.y += (t.y - c.y) * ease;
    paint();
    if (Math.abs(t.x - c.x) > 0.3 || Math.abs(t.y - c.y) > 0.3) {
      frame.current = requestAnimationFrame(loop);
    } else {
      frame.current = 0;
    }
  }, [paint, reducedMotion]);

  const moveTo = useCallback(
    (x: number, y: number) => {
      const box = listRef.current?.getBoundingClientRect();
      if (!box) return;
      target.current = {
        x: Math.min(Math.max(x + 220, 220), box.width - 200),
        y: Math.min(Math.max(y, 150), box.height - 120),
      };
      if (snapNext.current) {
        current.current = { ...target.current };
        snapNext.current = false;
        paint();
        return;
      }
      if (!frame.current) frame.current = requestAnimationFrame(loop);
    },
    [loop, paint],
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = listRef.current?.getBoundingClientRect();
    if (!box) return;
    moveTo(e.clientX - box.left, e.clientY - box.top);
  };

  const onListLeave = () => {
    setActive(null);
    snapNext.current = true;
  };

  const hoverRow = (p: ArchiveProject) => {
    setActive(p.n);
    setPeek(p);
  };

  const focusRow = (p: ArchiveProject, e: FocusEvent<HTMLButtonElement>) => {
    hoverRow(p);
    const box = listRef.current?.getBoundingClientRect();
    if (!box) return;
    const row = e.currentTarget.getBoundingClientRect();
    snapNext.current = true;
    moveTo(box.width * 0.6 - 220, row.top - box.top + row.height / 2);
  };

  const handleBackClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onBack) return;
    e.preventDefault();
    onBack();
  };

  const Container = embedded ? 'div' : 'main';
  const TitleTag = embedded ? 'h2' : 'h1';

  return (
    <Container
      className={`pa ${pointerMode ? 'pa--pointer' : 'pa--touch'}${embedded ? ' pa--embedded' : ''}`}
    >
      <div className="pa-inner">
        <header className="pa-head">
          {!embedded && (
            <a className="pa-back" href={backHref} onClick={handleBackClick}>
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 3.5L5.5 8l4.5 4.5" />
              </svg>
              {backLabel}
            </a>
          )}
          <p className="pa-intro">
            {pointerMode
              ? 'Everything I have built, from security tools to distributed systems. Hover a project to preview it.'
              : 'Everything I have built. Tap a project to preview it.'}
          </p>
        </header>

        <TitleTag className="pa-title">
          Projects<sup className="pa-count">({pad(list.length)})</sup>
        </TitleTag>

        <div className="pa-filters" role="group" aria-label="Filter by area">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`pa-filter${area === f.id ? ' is-on' : ''}`}
              aria-pressed={area === f.id}
              onClick={() => pickArea(f.id)}
            >
              <span className="pa-filter-dot" aria-hidden="true" />
              {f.label}
              <span className="pa-filter-count">{f.count}</span>
            </button>
          ))}
        </div>

        {pointerMode ? (
          <div
            className="pa-list"
            ref={listRef}
            onPointerMove={onPointerMove}
            onPointerLeave={onListLeave}
          >
            <ol className={`pa-rows${active ? ' has-active' : ''}`}>
              {list.map((p) => (
                <li key={p.n} className={`pa-row${active === p.n ? ' is-active' : ''}`}>
                  <button
                    type="button"
                    className="pa-row-btn"
                    onMouseEnter={() => hoverRow(p)}
                    onFocus={(e) => focusRow(p, e)}
                    onBlur={() => setActive(null)}
                    onClick={() => onOpen?.(p)}
                    aria-label={`Open ${p.name}`}
                  >
                    <span className="pa-num">{p.n}</span>
                    <span className="pa-name">{p.name}</span>
                    <span className="pa-meta">
                      <span className="pa-meta-area">{areas[p.area]}</span>
                      <span>{p.stack.join(', ')}</span>
                    </span>
                    <span className="pa-arrow" aria-hidden="true">
                      <svg
                        width="32"
                        height="32"
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 25L25 7M11 7h14v14" />
                      </svg>
                    </span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="pa-peek" ref={peekRef} aria-hidden="true">
              {peek && (
                <div
                  className={`pa-peek-card${active ? ' is-visible' : ''}`}
                  style={{ '--cover': peek.cover } as CSSProperties}
                >
                  {peek.image ? (
                    <img className="pa-peek-img" src={peek.image} alt="" />
                  ) : (
                    <div className="pa-peek-top">
                      <span>{peek.n}</span>
                      <span>{areas[peek.area]}</span>
                    </div>
                  )}
                  <div className="pa-peek-name">{peek.name}</div>
                  <p className="pa-peek-desc">{peek.desc}</p>
                  <div className="pa-peek-stack">
                    {peek.stack.join(', ')}
                    {peek.more > 0 ? ` and ${peek.more} more` : ''}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <ol className="pa-acc">
            {list.map((p) => {
              const isOpen = open === p.n;
              const panelId = `pa-panel-${p.n}`;
              return (
                <li key={p.n} className={`pa-acc-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="pa-acc-btn"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : p.n)}
                  >
                    <span className="pa-acc-text">
                      <span className="pa-acc-meta">
                        <span className="pa-num">{p.n}</span>
                        {areas[p.area]}
                      </span>
                      <span className="pa-acc-name">{p.name}</span>
                    </span>
                    <svg
                      className="pa-acc-icon"
                      aria-hidden="true"
                      width="26"
                      height="26"
                      viewBox="0 0 26 26"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M6 13h14" />
                      <path className="pa-acc-icon-v" d="M13 6v14" />
                    </svg>
                  </button>

                  <div
                    className="pa-acc-panel"
                    id={panelId}
                    {...(isOpen ? {} : { inert: '' })}
                  >
                    <div className="pa-acc-panel-inner">
                      <div className="pa-card" style={{ '--cover': p.cover } as CSSProperties}>
                        {p.image && <img className="pa-card-img" src={p.image} alt="" />}
                        <p className="pa-card-desc">{p.desc}</p>
                        <div className="pa-card-stack">
                          {p.stack.join(', ')}
                          {p.more > 0 ? ` and ${p.more} more` : ''}
                        </div>
                        <div className="pa-card-actions">
                          <button type="button" className="pa-card-main" onClick={() => onOpen?.(p)}>
                            Read the details
                          </button>
                          {p.repo && (
                            <a
                              className="pa-card-icon"
                              href={p.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${p.name} on GitHub`}
                            >
                              <svg
                                aria-hidden="true"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.4 4.4 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.5 2.5 5.5 2.8 5.5 2.8a4.4 4.4 0 0 0-.1 3.2A4.7 4.7 0 0 0 4 9.2c0 4.6 2.8 5.6 5.5 6a3 3 0 0 0-.8 2.3V21" />
                              </svg>
                            </a>
                          )}
                          {p.liveUrl && (
                            <a
                              className="pa-card-icon"
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open the ${p.name} live site`}
                            >
                              <svg
                                aria-hidden="true"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
                              </svg>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}

        {list.length === 0 && <p className="pa-empty">No projects in this area yet.</p>}
      </div>
    </Container>
  );
}
