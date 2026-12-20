import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { portfolioData, type Project } from '../data';
import { buildProjectDossier } from './project-modal';

interface ProjectDetailModalProps {
  project: Project | null;
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
  onClose: () => void;
}

const SECTION_LABELS = ['Overview', 'How it works', 'Stack', 'Source'] as const;

interface ProjectScreenshotGalleryProps {
  screenshots: string[];
  projectName: string;
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onImageError: (src: string) => void;
  onExpand?: () => void;
  compact?: boolean;
}

function ProjectScreenshotGallery({
  screenshots,
  projectName,
  activeIndex,
  onSelectIndex,
  onImageError,
  onExpand,
  compact = false,
}: ProjectScreenshotGalleryProps) {
  if (screenshots.length === 0) return null;

  const safeIndex = Math.min(activeIndex, screenshots.length - 1);
  const currentSrc = screenshots[safeIndex];
  const hasMultiple = screenshots.length > 1;

  return (
    <div className={compact ? 'mt-4' : 'mt-6'}>
      <div className="relative rounded-[14px] overflow-hidden border border-[#ebe5da] bg-[#f2eee6]">
        <button
          type="button"
          onClick={onExpand}
          aria-label={`Expand ${projectName} screenshot ${safeIndex + 1}`}
          className={`w-full flex items-center justify-center bg-[#f2eee6] p-0 border-0 cursor-zoom-in block ${
            compact ? 'aspect-[16/10]' : 'min-h-[260px] max-h-[420px]'
          }`}
        >
          <img
            src={currentSrc}
            alt={`${projectName} preview ${safeIndex + 1} of ${screenshots.length}`}
            onError={() => onImageError(currentSrc)}
            className={`w-full object-contain object-center block ${
              compact ? 'h-full' : 'h-auto max-h-[420px]'
            }`}
          />
        </button>

        <div className="flex items-center justify-between px-3.5 py-2 border-t border-[#ebe5da] bg-[#fbf9f5]">
          <span className="text-[12.5px] font-medium text-[#7a746a] tabular-nums">
            {hasMultiple ? `Screen ${safeIndex + 1} of ${screenshots.length}` : 'Preview'}
          </span>
          <div className="flex items-center gap-1.5">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  aria-label="Previous screenshot"
                  onClick={() =>
                    onSelectIndex((safeIndex - 1 + screenshots.length) % screenshots.length)
                  }
                  className="w-7 h-7 rounded-full border border-[#e2dccf] bg-[#fbf9f5] hover:bg-[#efeae0] text-[#1c1b19] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft size={13} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  aria-label="Next screenshot"
                  onClick={() => onSelectIndex((safeIndex + 1) % screenshots.length)}
                  className="w-7 h-7 rounded-full border border-[#e2dccf] bg-[#fbf9f5] hover:bg-[#efeae0] text-[#1c1b19] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight size={13} strokeWidth={1.8} />
                </button>
              </>
            )}
            {onExpand && (
              <button
                type="button"
                aria-label="Expand screenshot"
                onClick={onExpand}
                className="w-7 h-7 rounded-full border border-[#e2dccf] bg-[#fbf9f5] hover:bg-[#efeae0] text-[#1c1b19] flex items-center justify-center cursor-pointer transition-colors"
              >
                <Maximize2 size={12} strokeWidth={1.8} />
              </button>
            )}
          </div>
        </div>
      </div>

      {hasMultiple && (
        <div
          className="mt-2.5 flex items-center gap-2 overflow-x-auto project-chips pb-0.5"
          role="list"
          aria-label={`${projectName} screenshots`}
        >
          {screenshots.map((src, idx) => {
            const isSelected = idx === safeIndex;
            return (
              <button
                key={src + idx}
                type="button"
                aria-label={`View screenshot ${idx + 1} of ${screenshots.length}`}
                aria-pressed={isSelected}
                onClick={() => onSelectIndex(idx)}
                className={`relative flex-none aspect-[16/10] ${
                  compact ? 'w-20' : 'w-24'
                } rounded-[10px] overflow-hidden border bg-[#f2eee6] cursor-pointer transition-all ${
                  isSelected
                    ? 'border-[#1c1b19] ring-1 ring-[#1c1b19]'
                    : 'border-[#ebe5da] opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt={`${projectName} thumbnail ${idx + 1}`}
                  onError={() => onImageError(src)}
                  className="w-full h-full object-contain object-center block"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const ProjectDetailModal = ({
  project,
  projects,
  onSelectProject,
  onClose,
}: ProjectDetailModalProps) => {
  const [activeSection, setActiveSection] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [hiddenImages, setHiddenImages] = useState<Record<string, boolean>>({});
  const desktopScrollRef = useRef<HTMLDivElement | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const projectList = projects && projects.length > 0 ? projects : portfolioData.projects;

  const { currentIndex, prevProject, nextProject } = useMemo(() => {
    if (!project || projectList.length === 0) {
      return { currentIndex: 0, prevProject: null, nextProject: null };
    }
    const idx = projectList.findIndex((p) => p.id === project.id);
    const safeIdx = idx >= 0 ? idx : 0;
    const total = projectList.length;
    return {
      currentIndex: safeIdx,
      prevProject: total > 1 ? projectList[(safeIdx + total - 1) % total] : null,
      nextProject: total > 1 ? projectList[(safeIdx + 1) % total] : null,
    };
  }, [project, projectList]);

  const dossier = useMemo(() => (project ? buildProjectDossier(project) : null), [project]);

  const visibleScreenshots = dossier ? dossier.screenshots.filter((src) => !hiddenImages[src]) : [];

  useEffect(() => {
    setActiveSection(0);
    setActiveImageIndex(0);
    setIsImageZoomed(false);
    setHiddenImages({});
    if (desktopScrollRef.current) desktopScrollRef.current.scrollTop = 0;
    if (mobileScrollRef.current) mobileScrollRef.current.scrollTop = 0;
  }, [project?.id]);

  useEffect(() => {
    if (desktopScrollRef.current) desktopScrollRef.current.scrollTop = 0;
  }, [activeSection]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (isImageZoomed) {
        if (e.key === 'Escape') {
          setIsImageZoomed(false);
        } else if (e.key === 'ArrowLeft' && visibleScreenshots.length > 1) {
          setActiveImageIndex((idx) => (idx - 1 + visibleScreenshots.length) % visibleScreenshots.length);
        } else if (e.key === 'ArrowRight' && visibleScreenshots.length > 1) {
          setActiveImageIndex((idx) => (idx + 1) % visibleScreenshots.length);
        }
        return;
      }
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && prevProject && onSelectProject) {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject && onSelectProject) {
        onSelectProject(nextProject);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, prevProject, nextProject, onSelectProject, onClose, isImageZoomed, visibleScreenshots.length]);

  useEffect(() => {
    if (!project) return;
    const html = document.documentElement;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = html.style.overflow;
    document.body.style.overflow = 'hidden';
    html.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('lenis-scroll-lock', { detail: { locked: true } }));
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      html.style.overflow = prevHtmlOverflow;
      window.dispatchEvent(new CustomEvent('lenis-scroll-lock', { detail: { locked: false } }));
    };
  }, [project]);

  const handleJumpMobileSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const container = mobileScrollRef.current;
    const target = container?.querySelector<HTMLElement>(`#${id}`);
    if (container && target) {
      container.scrollTo({
        top: target.offsetTop - 8,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  if (!project || !dossier) return null;

  const positionLabel = `Project ${currentIndex + 1} of ${projectList.length}`;
  const primaryActionHref = dossier.repoUrl || dossier.liveUrl;
  const primaryActionLabel = dossier.repoUrl ? 'Open on GitHub' : 'Open Live Demo';

  const modalFontStyle: React.CSSProperties = {
    fontFamily: "'Geist', 'Inter', system-ui, -apple-system, sans-serif",
  };
  const monoFontStyle: React.CSSProperties = {
    fontFamily: "'Geist Mono', 'JetBrains Mono', monospace",
  };

  const modalContent = (
    <AnimatePresence>
      <motion.div
        key="project-modal-backdrop"
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="fixed inset-0 z-[90] flex items-end md:items-center justify-center md:p-8 overscroll-contain"
        style={{ backgroundColor: 'rgba(27, 25, 22, 0.5)', zIndex: 90, ...modalFontStyle }}
      >
        {/* ═════════ DESKTOP EDITORIAL MODAL (>= 768px) ═════════ */}
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-labelledby="pname-desktop"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="hidden md:flex relative w-full max-w-[1100px] h-[min(720px,88vh)] bg-[#fbf9f5] text-[#1c1b19] rounded-[20px] overflow-hidden flex-col"
          style={{
            boxShadow: '0 30px 60px -30px rgba(0,0,0,0.45)',
          }}
        >
          {/* Desktop Top Header */}
          <header className="flex-none flex items-center gap-4 pl-8 pr-6 py-[22px] border-b border-[#ebe5da]">
            <div className="flex-1 min-w-0 flex items-baseline gap-3.5 flex-wrap">
              <h1
                id="pname-desktop"
                className="m-0 text-[26px] font-semibold tracking-[-0.02em] text-[#1c1b19] truncate"
              >
                {dossier.name}
              </h1>
              {dossier.statusLabel && (
                <span
                  className="text-[13.5px] inline-flex items-center gap-1.5"
                  style={{ color: dossier.statusTone }}
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full inline-block"
                    style={{ backgroundColor: dossier.statusTone }}
                  />
                  {dossier.statusLabel}
                </span>
              )}
            </div>

            <span className="text-[13.5px] text-[#7a746a] whitespace-nowrap">{positionLabel}</span>

            <button
              type="button"
              aria-label="Previous project"
              disabled={!prevProject || !onSelectProject}
              onClick={() => prevProject && onSelectProject?.(prevProject)}
              className="w-11 h-11 rounded-full border border-[#e2dccf] bg-transparent hover:bg-[#efeae0] text-[#1c1b19] disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              aria-label="Next project"
              disabled={!nextProject || !onSelectProject}
              onClick={() => nextProject && onSelectProject?.(nextProject)}
              className="w-11 h-11 rounded-full border border-[#e2dccf] bg-transparent hover:bg-[#efeae0] text-[#1c1b19] disabled:opacity-35 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={16} strokeWidth={1.7} />
            </button>

            <span aria-hidden="true" className="w-px h-6 bg-[#e2dccf]" />

            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-[#1c1b19] hover:bg-[#2b2925] text-[#fbf9f5] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={15} strokeWidth={1.8} />
            </button>
          </header>

          {/* Desktop 2-Column Body */}
          <div className="flex-1 min-h-0 flex">
            {/* Left Sidebar Navigation & Facts */}
            <nav
              aria-label="Sections"
              className="w-[248px] flex-none border-r border-[#ebe5da] px-4 py-6 flex flex-col gap-1"
            >
              {SECTION_LABELS.map((label, idx) => {
                const isActive = idx === activeSection;
                return (
                  <button
                    key={label}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setActiveSection(idx)}
                    className={`h-12 rounded-[12px] px-4 text-[15px] text-left flex items-center gap-3 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#efeae0] text-[#1c1b19] font-semibold'
                        : 'bg-transparent text-[#5f5a51] font-normal hover:bg-[#efeae0]'
                    }`}
                  >
                    <span className="text-[12px] text-[#9a9387]" style={monoFontStyle}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{label}</span>
                  </button>
                );
              })}

              {/* 2×2 Facts Grid */}
              <div className="mt-auto grid grid-cols-2 gap-x-2.5 gap-y-4 px-4 pb-2">
                {dossier.facts.map((fact) => (
                  <div key={fact.k}>
                    <div className="text-[20px] font-semibold tracking-[-0.01em] text-[#1c1b19]">
                      {fact.v}
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-[#7a746a] leading-[1.35]">
                      {fact.k}
                    </div>
                  </div>
                ))}
              </div>
            </nav>

            {/* Right Content Scroll Pane */}
            <div
              ref={desktopScrollRef}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="flex-1 min-w-0 min-h-0 overflow-y-auto overscroll-contain project-modal-scroll"
            >
              <div className="max-w-[760px] px-10 pt-8 pb-16">
                {activeSection === 0 && (
                  <div>
                    <h2 className="m-0 text-[34px] leading-[1.15] font-semibold tracking-[-0.025em] text-[#1c1b19] max-w-[600px]">
                      {dossier.tagline}
                    </h2>
                    <p className="mt-[18px] mb-0 text-[17px] leading-[1.7] text-[#4a463f] max-w-[62ch]">
                      {dossier.summary}
                    </p>

                    <ProjectScreenshotGallery
                      screenshots={visibleScreenshots}
                      projectName={dossier.name}
                      activeIndex={activeImageIndex}
                      onSelectIndex={setActiveImageIndex}
                      onImageError={(src) =>
                        setHiddenImages((prev) => ({ ...prev, [src]: true }))
                      }
                      onExpand={() => setIsImageZoomed(true)}
                    />

                    <div className="mt-10 grid grid-cols-2 gap-8">
                      {dossier.columns.map((col) => (
                        <div key={col.title}>
                          <h3
                            className="m-0 mb-3.5 text-[14px] font-semibold flex items-center gap-2"
                            style={{ color: col.tone }}
                          >
                            <span
                              aria-hidden="true"
                              className="w-[7px] h-[7px] rounded-full inline-block"
                              style={{ backgroundColor: col.tone }}
                            />
                            {col.title}
                          </h3>
                          <ul className="m-0 p-0 list-none flex flex-col">
                            {col.items.map((item) => (
                              <li
                                key={item}
                                className="text-[15.5px] leading-[1.5] text-[#2b2925] py-[11px] border-t border-[#ebe5da]"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeSection === 1 && (
                  <div>
                    <h2 className="m-0 text-[28px] font-semibold tracking-[-0.02em] text-[#1c1b19]">
                      How it works
                    </h2>
                    <p className="mt-3 mb-7 text-[16.5px] leading-[1.65] text-[#4a463f]">
                      {dossier.archNote}
                    </p>
                    <ol className="m-0 p-0 list-none">
                      {dossier.stages.map((stage) => (
                        <li
                          key={stage.n + stage.title}
                          className="grid grid-cols-[44px_minmax(0,1fr)] gap-2 py-[18px] border-t border-[#ebe5da]"
                        >
                          <span
                            className="text-[13px] text-[#9a9387] pt-[3px]"
                            style={monoFontStyle}
                          >
                            {stage.n}
                          </span>
                          <div>
                            <div className="text-[17px] font-semibold text-[#1c1b19]">
                              {stage.title}
                            </div>
                            <div className="mt-1 text-[15.5px] leading-[1.6] text-[#4a463f]">
                              {stage.what}
                            </div>
                            {stage.tech && (
                              <div className="mt-2 text-[13.5px] text-[#7a746a]">{stage.tech}</div>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {activeSection === 2 && (
                  <div>
                    <h2 className="m-0 mb-6 text-[28px] font-semibold tracking-[-0.02em] text-[#1c1b19]">
                      Stack
                    </h2>
                    <dl className="m-0">
                      {dossier.stack.map((group) => (
                        <div
                          key={group.key}
                          className="grid grid-cols-[150px_minmax(0,1fr)] gap-4 py-[18px] border-t border-[#ebe5da]"
                        >
                          <dt className="text-[14.5px] font-semibold text-[#1c1b19]">
                            {group.key}
                          </dt>
                          <dd className="m-0 text-[15.5px] leading-[1.65] text-[#4a463f]">
                            {group.vals}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {activeSection === 3 && (
                  <div>
                    <h2 className="m-0 text-[28px] font-semibold tracking-[-0.02em] text-[#1c1b19]">
                      Source
                    </h2>
                    <p className="mt-3 mb-6 text-[16.5px] leading-[1.65] text-[#4a463f]">
                      {dossier.repoUrl
                        ? 'The code is public on GitHub.'
                        : 'Live deployment and project artifacts.'}
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      {dossier.repoUrl && (
                        <a
                          href={dossier.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-12 inline-flex items-center gap-2.5 px-[22px] rounded-full bg-[#1c1b19] hover:bg-[#000] text-[#fbf9f5] text-[15px] font-medium no-underline transition-colors"
                        >
                          <span>Open on GitHub</span>
                          <ArrowUpRight size={15} strokeWidth={1.8} />
                        </a>
                      )}
                      {dossier.liveUrl && (
                        <a
                          href={dossier.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-12 inline-flex items-center gap-2.5 px-[22px] rounded-full border border-[#e2dccf] bg-transparent hover:bg-[#efeae0] text-[#1c1b19] text-[15px] font-medium no-underline transition-colors"
                        >
                          <span>Open Live Demo</span>
                          <ArrowUpRight size={15} strokeWidth={1.8} />
                        </a>
                      )}
                    </div>

                    <h3 className="mt-9 mb-3 text-[14px] font-semibold text-[#1c1b19]">
                      Run it yourself
                    </h3>
                    <div className="bg-[#f2eee6] rounded-[12px] px-5 py-4 flex flex-col gap-1.5">
                      {dossier.commands.map((cmd) => (
                        <code
                          key={cmd}
                          className="text-[13.5px] leading-[1.6] text-[#2b2925] break-all"
                          style={monoFontStyle}
                        >
                          {cmd}
                        </code>
                      ))}
                    </div>

                    {dossier.topics.length > 0 && (
                      <>
                        <h3 className="mt-9 mb-3 text-[14px] font-semibold text-[#1c1b19]">
                          Topics
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {dossier.topics.map((topic) => (
                            <span
                              key={topic}
                              className="text-[13.5px] text-[#4a463f] border border-[#e2dccf] rounded-full px-3 py-1.5"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* Inline Prev / Next Section Footer */}
                <div className="mt-12 pt-5 border-t border-[#ebe5da] flex justify-between gap-4">
                  {activeSection > 0 ? (
                    <button
                      type="button"
                      onClick={() => setActiveSection((s) => Math.max(0, s - 1))}
                      className="h-11 rounded-full bg-transparent hover:bg-[#efeae0] px-3.5 text-[14.5px] text-[#4a463f] hover:text-[#1c1b19] cursor-pointer transition-colors"
                    >
                      ← {SECTION_LABELS[activeSection - 1]}
                    </button>
                  ) : (
                    <span />
                  )}

                  {activeSection < SECTION_LABELS.length - 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSection((s) => Math.min(SECTION_LABELS.length - 1, s + 1))
                      }
                      className="h-11 rounded-full bg-transparent hover:bg-[#efeae0] px-3.5 text-[14.5px] font-medium text-[#1c1b19] cursor-pointer transition-colors"
                    >
                      {SECTION_LABELS[activeSection + 1]} →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ═════════ MOBILE BOTTOM SHEET (< 768px) ═════════ */}
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-labelledby="pname-mobile"
          initial={prefersReducedMotion ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="flex md:hidden fixed inset-x-0 bottom-0 top-10 bg-[#fbf9f5] text-[#1c1b19] rounded-t-[24px] flex-col overflow-hidden"
        >
          {/* Drag Handle */}
          <div aria-hidden="true" className="flex-none flex justify-center pt-2.5">
            <span className="w-10 h-[5px] rounded-[3px] bg-[#d9d2c5]" />
          </div>

          {/* Mobile Header */}
          <header className="flex-none flex items-start gap-3 px-5 pt-3.5 pb-3">
            <div className="flex-1 min-w-0">
              <div className="text-[13px] text-[#7a746a]">
                <span>{positionLabel}</span>
                {dossier.statusLabel && (
                  <span
                    className="ml-2.5 inline-flex items-center gap-1.5"
                    style={{ color: dossier.statusTone }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full inline-block"
                      style={{ backgroundColor: dossier.statusTone }}
                    />
                    {dossier.statusLabel}
                  </span>
                )}
              </div>
              <h1
                id="pname-mobile"
                className="mt-1 mb-0 text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] text-[#1c1b19] break-words"
              >
                {dossier.name}
              </h1>
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="flex-none w-11 h-11 rounded-full bg-[#efeae0] text-[#1c1b19] flex items-center justify-center cursor-pointer"
            >
              <X size={15} strokeWidth={1.8} />
            </button>
          </header>

          {/* Jump-to-Section Chips */}
          <nav
            aria-label="Jump to section"
            className="flex-none flex gap-1.5 px-5 pb-3.5 overflow-x-auto border-b border-[#ebe5da] project-chips"
          >
            {[
              { id: 'm-overview', label: 'Overview' },
              { id: 'm-how', label: 'How it works' },
              { id: 'm-stack', label: 'Stack' },
              { id: 'm-source', label: 'Source' },
            ].map((chip) => (
              <a
                key={chip.id}
                href={`#${chip.id}`}
                onClick={(e) => handleJumpMobileSection(e, chip.id)}
                className="flex-none h-9 inline-flex items-center px-3 rounded-full border border-[#e2dccf] text-[#2b2925] text-[13.5px] no-underline"
              >
                {chip.label}
              </a>
            ))}
          </nav>

          {/* Single Continuous Scrollable Body */}
          <div
            ref={mobileScrollRef}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y px-5 pb-7 project-modal-scroll"
          >
            <section id="m-overview" className="pt-6">
              <h2 className="m-0 text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#1c1b19]">
                {dossier.tagline}
              </h2>
              <p className="mt-3 mb-0 text-[16px] leading-[1.65] text-[#4a463f]">
                {dossier.summary}
              </p>

              <ProjectScreenshotGallery
                screenshots={visibleScreenshots}
                projectName={dossier.name}
                activeIndex={activeImageIndex}
                onSelectIndex={setActiveImageIndex}
                onImageError={(src) =>
                  setHiddenImages((prev) => ({ ...prev, [src]: true }))
                }
                onExpand={() => setIsImageZoomed(true)}
                compact
              />

              {/* 2×2 Hairline Bento Facts Card */}
              <div className="mt-[22px] grid grid-cols-2 gap-px bg-[#ebe5da] border border-[#ebe5da] rounded-[14px] overflow-hidden">
                {dossier.facts.map((fact) => (
                  <div key={fact.k} className="bg-[#fbf9f5] px-4 py-3.5">
                    <div className="text-[20px] font-semibold text-[#1c1b19]">{fact.v}</div>
                    <div className="mt-0.5 text-[13px] text-[#7a746a]">{fact.k}</div>
                  </div>
                ))}
              </div>

              {dossier.columns.map((col) => (
                <div key={col.title} className="mt-7">
                  <h3
                    className="m-0 mb-1.5 text-[14px] font-semibold flex items-center gap-2"
                    style={{ color: col.tone }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-[7px] h-[7px] rounded-full inline-block"
                      style={{ backgroundColor: col.tone }}
                    />
                    {col.title}
                  </h3>
                  <ul className="m-0 p-0 list-none">
                    {col.items.map((item) => (
                      <li
                        key={item}
                        className="text-[15.5px] leading-[1.5] text-[#2b2925] py-[11px] border-b border-[#ebe5da]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section id="m-how" className="pt-10">
              <h2 className="m-0 text-[21px] font-semibold tracking-[-0.015em] text-[#1c1b19]">
                How it works
              </h2>
              <p className="my-2 text-[15.5px] leading-[1.6] text-[#4a463f]">
                {dossier.archNote}
              </p>
              <ol className="m-0 p-0 list-none">
                {dossier.stages.map((stage) => (
                  <li
                    key={stage.n + stage.title}
                    className="grid grid-cols-[32px_minmax(0,1fr)] py-3.5 border-b border-[#ebe5da]"
                  >
                    <span className="text-[12.5px] text-[#9a9387] pt-0.5" style={monoFontStyle}>
                      {stage.n}
                    </span>
                    <div>
                      <div className="text-[16px] font-semibold text-[#1c1b19]">{stage.title}</div>
                      <div className="mt-0.5 text-[15px] leading-[1.55] text-[#4a463f]">
                        {stage.what}
                      </div>
                      {stage.tech && (
                        <div className="mt-1.5 text-[13px] text-[#7a746a]">{stage.tech}</div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="m-stack" className="pt-10">
              <h2 className="m-0 mb-1.5 text-[21px] font-semibold tracking-[-0.015em] text-[#1c1b19]">
                Stack
              </h2>
              <dl className="m-0">
                {dossier.stack.map((group) => (
                  <div key={group.key} className="py-3.5 border-b border-[#ebe5da]">
                    <dt className="text-[13.5px] font-semibold text-[#7a746a]">{group.key}</dt>
                    <dd className="m-0 mt-1 text-[15.5px] leading-[1.6] text-[#2b2925]">
                      {group.vals}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="m-source" className="pt-10">
              <h2 className="m-0 mb-3 text-[21px] font-semibold tracking-[-0.015em] text-[#1c1b19]">
                Run it yourself
              </h2>
              <div className="bg-[#f2eee6] rounded-[12px] px-4 py-3.5 flex flex-col gap-1.5">
                {dossier.commands.map((cmd) => (
                  <code
                    key={cmd}
                    className="text-[13px] leading-[1.55] text-[#2b2925] break-all"
                    style={monoFontStyle}
                  >
                    {cmd}
                  </code>
                ))}
              </div>

              {dossier.liveUrl && dossier.repoUrl && (
                <a
                  href={dossier.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 h-11 w-full rounded-full border border-[#e2dccf] text-[#1c1b19] flex items-center justify-center gap-2 text-[14px] font-medium no-underline"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight size={14} strokeWidth={1.8} />
                </a>
              )}

              {dossier.topics.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-[18px]">
                  {dossier.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-[13.5px] text-[#4a463f] border border-[#e2dccf] rounded-full px-3 py-1.5"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Mobile Sticky Bottom Dock */}
          <div className="flex-none flex items-center gap-2.5 px-4 pt-3 pb-[calc(20px+env(safe-area-inset-bottom,0px))] border-t border-[#ebe5da] bg-[#fbf9f5]">
            <button
              type="button"
              aria-label="Previous project"
              disabled={!prevProject || !onSelectProject}
              onClick={() => prevProject && onSelectProject?.(prevProject)}
              className="flex-none w-[52px] h-[52px] rounded-full border border-[#e2dccf] bg-transparent text-[#1c1b19] disabled:opacity-35 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={16} strokeWidth={1.7} />
            </button>

            {primaryActionHref ? (
              <a
                href={primaryActionHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-[52px] rounded-full bg-[#1c1b19] text-[#fbf9f5] flex items-center justify-center gap-2.5 text-[15.5px] font-medium no-underline"
              >
                <span>{primaryActionLabel}</span>
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </a>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[52px] rounded-full bg-[#1c1b19] text-[#fbf9f5] flex items-center justify-center text-[15.5px] font-medium cursor-pointer"
              >
                Close Dossier
              </button>
            )}

            <button
              type="button"
              aria-label="Next project"
              disabled={!nextProject || !onSelectProject}
              onClick={() => nextProject && onSelectProject?.(nextProject)}
              className="flex-none w-[52px] h-[52px] rounded-full border border-[#e2dccf] bg-transparent text-[#1c1b19] disabled:opacity-35 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight size={16} strokeWidth={1.7} />
            </button>
          </div>
        </motion.section>

        {/* ═════════ EXPANDED SCREENSHOT LIGHTBOX ═════════ */}
        {isImageZoomed && visibleScreenshots.length > 0 && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${dossier.name} expanded preview`}
            onClick={(e) => {
              e.stopPropagation();
              setIsImageZoomed(false);
            }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 md:p-10"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[1200px] max-h-[86vh] flex flex-col items-center"
            >
              <div className="w-full flex items-center justify-between text-[#f4f1ea] mb-3 px-1">
                <span className="text-[13.5px] font-medium">
                  {dossier.name}
                  {visibleScreenshots.length > 1
                    ? ` · Screen ${Math.min(activeImageIndex, visibleScreenshots.length - 1) + 1} of ${visibleScreenshots.length}`
                    : ''}
                </span>
                <button
                  type="button"
                  aria-label="Close expanded preview"
                  onClick={() => setIsImageZoomed(false)}
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X size={16} strokeWidth={1.8} />
                </button>
              </div>

              <div className="relative w-full rounded-[16px] overflow-hidden bg-[#181715] border border-white/15 flex items-center justify-center">
                <img
                  src={visibleScreenshots[Math.min(activeImageIndex, visibleScreenshots.length - 1)]}
                  alt={`${dossier.name} zoomed preview`}
                  className="max-w-full max-h-[78vh] w-auto h-auto object-contain block"
                />

                {visibleScreenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous zoomed screenshot"
                      onClick={() =>
                        setActiveImageIndex(
                          (idx) => (idx - 1 + visibleScreenshots.length) % visibleScreenshots.length,
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next zoomed screenshot"
                      onClick={() =>
                        setActiveImageIndex((idx) => (idx + 1) % visibleScreenshots.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent;
};
