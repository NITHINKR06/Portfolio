import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './mobile.css';
import { portfolioData } from '../data/portfolio';
import type { Certifications } from '../data';

type CertKind = 'comp' | 'course';
type CertFilter = 'all' | CertKind;

interface NormalizedCert {
  title: string;
  issuer: string;
  date: string;
  where: string;
  kind: CertKind;
  img: string;
  desc: string;
  skills: string[];
  link: string;
}

const MONTH_INDEX: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

const FULL_MONTHS: Record<string, string> = {
  jan: 'January',
  feb: 'February',
  mar: 'March',
  apr: 'April',
  may: 'May',
  jun: 'June',
  jul: 'July',
  aug: 'August',
  sep: 'September',
  oct: 'October',
  nov: 'November',
  dec: 'December',
};

function getFullMonthName(monthToken: string): string {
  if (!monthToken) return '';
  const key = monthToken.slice(0, 3).toLowerCase();
  return FULL_MONTHS[key] ?? monthToken;
}

const KIND_NAME: Record<CertKind, string> = {
  comp: 'Competition',
  course: 'Course',
};

function parseCertTime(dateStr?: string): number {
  if (!dateStr) return 0;
  const trimmed = dateStr.trim();
  if (/^\d{4}$/.test(trimmed)) {
    return Date.UTC(Number(trimmed), 0, 1);
  }
  const parts = trimmed.split(/\s+/);
  if (parts.length === 2) {
    const mon = MONTH_INDEX[parts[0].slice(0, 3).toLowerCase()];
    const year = Number(parts[1]);
    if (mon !== undefined && Number.isFinite(year)) {
      return Date.UTC(year, mon, 1);
    }
  }
  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function getCleanCertImage(imagePath?: string): string {
  if (!imagePath) return '';
  if (imagePath === '/certificate/udbhav.webp') return '/certificate/udhbav.webp';
  return imagePath;
}

type CertWithOptionalVerification = Certifications & {
  verificationUrl?: string;
};

export function MobileCertifications() {
  const [filter, setFilter] = useState<CertFilter>('all');
  const [openIndex, setOpenIndex] = useState<number>(-1);
  const [zoom, setZoom] = useState<boolean>(false);
  const sheetScrollRef = useRef<HTMLDivElement>(null);
  const sheetCloseBtnRef = useRef<HTMLButtonElement>(null);
  const zoomCloseBtnRef = useRef<HTMLButtonElement>(null);
  const zoomTriggerRef = useRef<HTMLButtonElement>(null);
  const lastRowTriggerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef<boolean>(false);
  const wasZoomRef = useRef<boolean>(false);

  const normalizedCerts = useMemo<NormalizedCert[]>(() => {
    const sorted = [...portfolioData.certifications].sort(
      (a, b) => parseCertTime(b.date) - parseCertTime(a.date),
    );

    return sorted.map((cert) => {
      const withVerify = cert as CertWithOptionalVerification;
      const kind: CertKind = cert.category === 'competition' ? 'comp' : 'course';
      return {
        title: cert.title,
        issuer: cert.issuer,
        date: cert.date.trim(),
        where: (cert.location ?? '').trim(),
        kind,
        img: getCleanCertImage(cert.image),
        desc: (cert.description ?? [])
          .map((d) => d.trim())
          .filter(Boolean)
          .join(' '),
        skills: (cert.skills ?? []).map((s) => s.trim()).filter(Boolean),
        link: (withVerify.verificationUrl || cert.link || '').trim(),
      };
    });
  }, []);

  const filteredCerts = useMemo(
    () =>
      normalizedCerts.filter((c) => filter === 'all' || c.kind === filter),
    [normalizedCerts, filter],
  );

  const years = useMemo(() => {
    const groups: {
      year: string;
      items: (NormalizedCert & { flatIndex: number; when: string })[];
    }[] = [];

    filteredCerts.forEach((cert, flatIndex) => {
      const year = cert.date.split(/\s+/).pop() || '';
      let group = groups.find((g) => g.year === year);
      if (!group) {
        group = { year, items: [] };
        groups.push(group);
      }
      const month = cert.date.includes(' ') ? cert.date.split(/\s+/)[0] : '';
      const monthFull = getFullMonthName(month);
      group.items.push({
        ...cert,
        flatIndex,
        when: KIND_NAME[cert.kind] + (monthFull ? `, ${monthFull}` : ''),
      });
    });

    return groups;
  }, [filteredCerts]);

  const filters = useMemo(() => {
    const defs: [CertFilter, string][] = [
      ['all', 'All'],
      ['comp', 'Competitions'],
      ['course', 'Courses'],
    ];
    return defs.map(([id, label]) => ({
      id,
      label,
      active: id === filter,
      count:
        id === 'all'
          ? normalizedCerts.length
          : normalizedCerts.filter((c) => c.kind === id).length,
    }));
  }, [filter, normalizedCerts]);

  const idx = openIndex >= 0 && openIndex < filteredCerts.length ? openIndex : -1;
  const cur = idx >= 0 ? filteredCerts[idx] : null;
  const isOpen = cur !== null;
  const isZoom = isOpen && zoom;

  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.dispatchEvent(
      new CustomEvent('lenis-scroll-lock', { detail: { locked: true } }),
    );

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.dispatchEvent(
        new CustomEvent('lenis-scroll-lock', { detail: { locked: false } }),
      );
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (zoom) {
        setZoom(false);
      } else {
        setOpenIndex(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, zoom]);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      sheetCloseBtnRef.current?.focus({ preventScroll: true });
    } else if (!isOpen && wasOpenRef.current) {
      lastRowTriggerRef.current?.focus({ preventScroll: true });
      lastRowTriggerRef.current = null;
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (isZoom && !wasZoomRef.current) {
      zoomCloseBtnRef.current?.focus({ preventScroll: true });
    } else if (!isZoom && wasZoomRef.current && isOpen) {
      zoomTriggerRef.current?.focus({ preventScroll: true });
    }
    wasZoomRef.current = isZoom;
  }, [isZoom, isOpen]);

  useEffect(() => {
    if (sheetScrollRef.current) {
      sheetScrollRef.current.scrollTop = 0;
    }
  }, [idx]);

  const countLabel = String(filteredCerts.length).padStart(2, '0');
  const place = cur && cur.where ? `, ${cur.where.toLowerCase()}` : '';
  const metaLine = cur ? `${KIND_NAME[cur.kind]}${place}, ${cur.date}` : '';
  const prevTitle = idx > 0 ? filteredCerts[idx - 1].title : 'None';
  const nextTitle =
    idx >= 0 && idx < filteredCerts.length - 1
      ? filteredCerts[idx + 1].title
      : 'None';

  return (
    <section
      id="certification"
      style={{
        position: 'relative',
        width: '100%',
        background: '#F4F1EA',
        color: '#141414',
        fontFamily: 'Inter, system-ui, sans-serif',
        padding: '40px 20px 56px',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '520px', margin: '0 auto' }}>
        <h2
          style={{
            margin: 0,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(38px, 13.33vw, 52px)',
            lineHeight: 0.92,
            fontWeight: 700,
            letterSpacing: '-0.05em',
          }}
        >
          Certificates
          <sup
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '15px',
              fontWeight: 400,
              letterSpacing: 0,
              color: '#D93829',
              verticalAlign: 'top',
              position: 'relative',
              top: '2px',
              marginLeft: '5px',
            }}
          >
            ({countLabel})
          </sup>
        </h2>

        <p
          style={{
            margin: '16px 0 0',
            maxWidth: '330px',
            fontSize: '15.5px',
            lineHeight: 1.55,
            color: '#5E5A54',
          }}
        >
          Hackathons I competed in and courses I finished. Tap one to open the
          certificate.
        </p>

        <div
          role="group"
          aria-label="Filter certificates"
          style={{ display: 'flex', gap: '22px', marginTop: '22px' }}
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={f.active}
              onClick={() => {
                setFilter(f.id);
                setOpenIndex(-1);
                setZoom(false);
              }}
              style={{
                height: '44px',
                border: 0,
                background: 'transparent',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'Inter, sans-serif',
                fontSize: '15.5px',
                fontWeight: f.active ? 600 : 400,
                color: f.active ? '#141414' : '#6F6A62',
                cursor: 'pointer',
              }}
            >
              {f.label}
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '12px',
                  fontWeight: 400,
                }}
              >
                {f.count}
              </span>
            </button>
          ))}
        </div>

        {years.map((y) => (
          <section key={y.year} style={{ marginTop: '30px' }}>
            <h3
              style={{
                margin: '0 0 6px',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '44px',
                lineHeight: 1,
                fontWeight: 600,
                letterSpacing: '-0.04em',
              }}
            >
              {y.year}
            </h3>

            {y.items.map((c) => (
              <button
                key={`${c.title}-${c.flatIndex}`}
                type="button"
                aria-label={`Open ${c.title}`}
                onClick={(e) => {
                  lastRowTriggerRef.current = e.currentTarget;
                  setOpenIndex(c.flatIndex);
                  setZoom(false);
                }}
                style={{
                  width: '100%',
                  border: 0,
                  background: 'transparent',
                  padding: '12px 0',
                  display: 'grid',
                  gridTemplateColumns: '76px minmax(0, 1fr)',
                  gap: '14px',
                  alignItems: 'center',
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: '#141414',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                <img
                  src={c.img}
                  alt=""
                  loading="lazy"
                  style={{
                    width: '76px',
                    height: '54px',
                    objectFit: 'cover',
                    objectPosition: 'top',
                    borderRadius: '6px',
                    border: '1px solid rgba(20,20,20,.12)',
                    boxSizing: 'border-box',
                    background: '#fff',
                  }}
                />
                <span
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '17px',
                      lineHeight: 1.22,
                      fontWeight: 500,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {c.title}
                  </span>
                  <span
                    style={{
                      fontSize: '13.5px',
                      color: '#5E5A54',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {c.issuer}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '12px',
                      color: '#6F6A62',
                    }}
                  >
                    {c.when}
                  </span>
                </span>
              </button>
            ))}
          </section>
        ))}
      </div>

      {/* Opened Certificate Sheet & Full-size Lightbox (portaled to body to escape MenuStage transforms) */}
      {(() => {
        const overlays = (
          <>
            {isOpen && cur && (
              <div
                className="mobile-cert-sheet-up"
                role="dialog"
                aria-modal="true"
                aria-hidden={isZoom || undefined}
                aria-label={cur.title}
                style={{
                  position: 'fixed',
                  inset: 0,
                  background: '#F4F1EA',
                  color: '#141414',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  zIndex: 90,
                  display: 'flex',
                  flexDirection: 'column',
                  paddingTop: 'env(safe-area-inset-top, 0px)',
                }}
              >
                <div
                  style={{
                    flex: 'none',
                    height: '60px',
                    padding: '0 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <button
                    ref={sheetCloseBtnRef}
                    type="button"
                    aria-label="Close"
                    onClick={() => {
                      setOpenIndex(-1);
                      setZoom(false);
                    }}
                    style={{
                      width: '44px',
                      height: '44px',
                      border: 0,
                      background: 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: '#141414',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M5 5l10 10M15 5L5 15" />
                    </svg>
                  </button>

                  <span
                    style={{
                      paddingRight: '10px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '13px',
                      color: '#5E5A54',
                    }}
                  >
                    {idx + 1} / {filteredCerts.length}
                  </span>
                </div>

                <div
                  ref={sheetScrollRef}
                  className="mobile-editorial-scroll"
                  style={{
                    flex: 1,
                    minHeight: 0,
                    overflowY: 'auto',
                    scrollbarWidth: 'none',
                    padding: '4px 20px 28px',
                  }}
                >
                  {cur.img && (
                    <>
                      <button
                        ref={zoomTriggerRef}
                        type="button"
                        aria-label="View the certificate full size"
                        onClick={() => setZoom(true)}
                        style={{
                          display: 'block',
                          width: '100%',
                          border: 0,
                          padding: 0,
                          background: 'transparent',
                          cursor: 'zoom-in',
                        }}
                      >
                        <img
                          src={cur.img}
                          alt={`${cur.title} certificate`}
                          style={{
                            display: 'block',
                            width: '100%',
                            height: 'auto',
                            borderRadius: '10px',
                            border: '1px solid rgba(20,20,20,.12)',
                            boxSizing: 'border-box',
                            background: '#fff',
                          }}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setZoom(true)}
                        style={{
                          marginTop: '4px',
                          height: '44px',
                          border: 0,
                          background: 'transparent',
                          padding: 0,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '14.5px',
                          color: '#5E5A54',
                          cursor: 'pointer',
                        }}
                      >
                        <svg
                          aria-hidden="true"
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5L9 7M2.5 13.5L7 9" />
                        </svg>
                        View full size
                      </button>
                    </>
                  )}

                  <p style={{ margin: '14px 0 0', fontSize: '14px', color: '#5E5A54' }}>
                    {metaLine}
                  </p>

                  <h3
                    style={{
                      margin: '8px 0 0',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '30px',
                      lineHeight: 1.08,
                      fontWeight: 700,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {cur.title}
                  </h3>

                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: '16px',
                      lineHeight: 1.45,
                      color: '#2B2925',
                    }}
                  >
                    {cur.issuer}
                  </p>

                  {cur.desc && (
                    <p
                      style={{
                        margin: '22px 0 0',
                        fontSize: '15.5px',
                        lineHeight: 1.62,
                        color: '#2B2925',
                      }}
                    >
                      {cur.desc}
                    </p>
                  )}

                  {cur.skills.length > 0 && (
                    <>
                      <p
                        style={{
                          margin: '24px 0 0',
                          fontSize: '13.5px',
                          color: '#6F6A62',
                        }}
                      >
                        What it covered
                      </p>
                      <p
                        style={{
                          margin: '6px 0 0',
                          fontSize: '16px',
                          lineHeight: 1.5,
                          color: '#141414',
                        }}
                      >
                        {cur.skills.join(', ')}
                      </p>
                    </>
                  )}

                  {cur.link && (
                    <a
                      href={cur.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        marginTop: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '50px',
                        borderRadius: '999px',
                        background: '#141414',
                        color: '#F4F1EA',
                        textDecoration: 'none',
                        fontSize: '15.5px',
                        fontWeight: 500,
                      }}
                    >
                      Verify this certificate
                    </a>
                  )}
                </div>

                <div
                  style={{
                    flex: 'none',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    borderTop: '1px solid rgba(20,20,20,.12)',
                    paddingBottom: 'env(safe-area-inset-bottom, 0px)',
                  }}
                >
                  <button
                    type="button"
                    className="mobile-cert-nav"
                    disabled={idx <= 0}
                    onClick={() => {
                      setZoom(false);
                      setOpenIndex(Math.max(idx - 1, 0));
                    }}
                    style={{
                      height: '60px',
                      border: 0,
                      background: 'transparent',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      padding: '0 20px',
                      gap: '2px',
                      color: '#141414',
                      fontFamily: 'Inter, sans-serif',
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '13px',
                        color: '#5E5A54',
                      }}
                    >
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M8.5 3L4.5 7l4 4" />
                      </svg>
                      Previous
                    </span>
                    <span
                      style={{
                        maxWidth: '100%',
                        fontSize: '14px',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {prevTitle}
                    </span>
                  </button>

                  <button
                    type="button"
                    className="mobile-cert-nav"
                    disabled={idx >= filteredCerts.length - 1}
                    onClick={() => {
                      setZoom(false);
                      setOpenIndex(Math.min(idx + 1, filteredCerts.length - 1));
                    }}
                    style={{
                      height: '60px',
                      border: 0,
                      borderLeft: '1px solid rgba(20,20,20,.12)',
                      background: 'transparent',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      justifyContent: 'center',
                      padding: '0 20px',
                      gap: '2px',
                      color: '#141414',
                      fontFamily: 'Inter, sans-serif',
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '13px',
                        color: '#5E5A54',
                      }}
                    >
                      Next
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5.5 3l4 4-4 4" />
                      </svg>
                    </span>
                    <span
                      style={{
                        maxWidth: '100%',
                        fontSize: '14px',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {nextTitle}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {isZoom && cur && cur.img && (
              <div
                className="mobile-cert-fade"
                role="dialog"
                aria-modal="true"
                aria-label={`${cur.title}, full size`}
                style={{
                  position: 'fixed',
                  inset: 0,
                  background: '#111110',
                  zIndex: 100,
                  display: 'flex',
                  flexDirection: 'column',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  paddingTop: 'env(safe-area-inset-top, 0px)',
                }}
              >
                <div
                  style={{
                    flex: 'none',
                    height: '60px',
                    padding: '0 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <button
                    ref={zoomCloseBtnRef}
                    type="button"
                    aria-label="Close full size"
                    onClick={() => setZoom(false)}
                    style={{
                      width: '44px',
                      height: '44px',
                      border: 0,
                      background: 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: '#F4F1EA',
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M5 5l10 10M15 5L5 15" />
                    </svg>
                  </button>

                  <span
                    style={{
                      minWidth: 0,
                      fontSize: '14.5px',
                      color: '#D9D4CA',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {cur.title}
                  </span>
                </div>

                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 8px',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={cur.img}
                    alt={`${cur.title} certificate`}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '100%',
                      objectFit: 'contain',
                      borderRadius: '4px',
                    }}
                  />
                </div>

                <p
                  style={{
                    flex: 'none',
                    margin: 0,
                    padding:
                      '18px 20px calc(30px + env(safe-area-inset-bottom, 0px))',
                    textAlign: 'center',
                    fontSize: '13.5px',
                    color: '#A8A399',
                  }}
                >
                  Pinch to zoom, or turn your phone sideways
                </p>
              </div>
            )}
          </>
        );

        return typeof document !== 'undefined'
          ? createPortal(overlays, document.body)
          : overlays;
      })()}
    </section>
  );
}
