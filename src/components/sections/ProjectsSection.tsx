/**
 * Section 2 (Featured Projects): Applies senior UI/UX hierarchy — a flagship full-width
 * 3D Spotlight card for the primary live project, concise scannable blueprint cards with
 * progressive disclosure (max 4 tech pills + overflow), pointer-tracking 3D tilt + specular
 * sheen, a 3D Grid / 3D Deck switcher synced to the 10 floating 3D mountain diamonds, and
 * a responsive Case Study dialog with Prev/Next keyboard navigation.
 * Libraries:
 * - react: Filtering, 3D tilt/sheen state, ResizeObserver deck sizing, and modal navigation.
 * - lucide-react: Tailored domain icons and controls.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  FileSearch,
  Github,
  GraduationCap,
  Hand,
  HeartHandshake,
  Layers,
  LayoutGrid,
  Leaf,
  Paintbrush,
  ScanFace,
  ShoppingBag,
  Sliders,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';
import { useTilt3D } from '../../hooks/useTilt3D';
import { SectionHeading } from '../ui/SectionHeading';

interface ProjectsSectionProps {
  onHoverProject: (index: number) => void;
}

type ProjectFilter = 'all' | 'vision' | 'genai' | 'web';

function getProjectVisual(project: ProjectItem) {
  switch (project.id) {
    case 'alphahand':
      return { icon: Hand, group: 'vision' as const, accent: 'apricot' as const };
    case 'sustainai-tracker':
      return { icon: Leaf, group: 'genai' as const, accent: 'teal' as const };
    case 'kms-cv-chatbot':
      return { icon: FileSearch, group: 'genai' as const, accent: 'apricot' as const };
    case 'face-attendance':
      return { icon: ScanFace, group: 'vision' as const, accent: 'teal' as const };
    case 'handwritten-digit-cnn':
      return { icon: Cpu, group: 'vision' as const, accent: 'apricot' as const };
    case 'virtual-ai-painter':
      return { icon: Paintbrush, group: 'vision' as const, accent: 'teal' as const };
    case 'hand-gesture-control':
      return { icon: Sliders, group: 'vision' as const, accent: 'teal' as const };
    case 'mental-health-support':
      return { icon: HeartHandshake, group: 'web' as const, accent: 'apricot' as const };
    case 'dar-ul-ilm':
      return { icon: GraduationCap, group: 'web' as const, accent: 'teal' as const };
    case 'novamart':
      return { icon: ShoppingBag, group: 'web' as const, accent: 'apricot' as const };
    default:
      return { icon: Layers, group: 'web' as const, accent: 'teal' as const };
  }
}

function ProjectCard3D({
  project,
  originalIndex,
  isHighlighted,
  featured = false,
  onHoverChange,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  originalIndex: number;
  isHighlighted: boolean;
  featured?: boolean;
  onHoverChange: (hovered: boolean) => void;
  onOpenCaseStudy: () => void;
}) {
  const tilt = useTilt3D<HTMLElement>({
    maxTilt: featured ? 4 : 6.5,
    scale: featured ? 1.006 : 1.012,
  });
  const visual = getProjectVisual(project);
  const Icon = visual.icon;
  const isApricot = visual.accent === 'apricot';

  const maxPills = featured ? 6 : 4;
  const visibleTech = project.technologies.slice(0, maxPills);
  const extraTechCount = Math.max(0, project.technologies.length - maxPills);

  const handleMouseLeave = () => {
    onHoverChange(false);
    tilt.onMouseLeave();
  };

  return (
    <div
      data-no-canvas-drag="true"
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={handleMouseLeave}
      className={`group h-full ${featured ? 'md:col-span-2' : ''}`}
    >
      <article
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        className={`alpine-panel tilt-card relative flex h-full flex-col overflow-hidden rounded-2xl ${
          featured ? 'lg:grid lg:grid-cols-12' : 'justify-between'
        } ${isHighlighted ? 'ring-2 ring-[var(--apricot)]/80' : ''}`}
      >

        {/* Blueprint Visual Stage */}
        <div
          className={`relative overflow-hidden bg-[var(--surface-subtle)] ${
            featured
              ? 'flex flex-col justify-between border-b border-[var(--border)] p-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-7'
              : 'border-b border-[var(--border)] px-5 py-4 sm:px-6'
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 360 140"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
            preserveAspectRatio="none"
          >
            <path
              d="M0 108 Q 75 52, 155 86 T 300 54 T 360 78"
              fill="none"
              stroke="var(--teal)"
              strokeWidth="1.2"
            />
            <path
              d="M0 122 Q 95 74, 180 102 T 325 70 T 360 90"
              fill="none"
              stroke="var(--apricot)"
              strokeWidth="1.2"
              strokeDasharray="5 7"
              className="animate-signal-dash"
            />
            <g className="animate-orbit-slow" style={{ transformOrigin: '312px 30px' }}>
              <circle cx="312" cy="30" r="40" fill="none" stroke="var(--teal)" strokeWidth="1" strokeDasharray="6 8" />
              <circle cx="352" cy="30" r="2.5" fill="var(--teal)" />
            </g>
            <g className="animate-orbit-reverse" style={{ transformOrigin: '312px 30px' }}>
              <circle
                cx="312"
                cy="30"
                r="22"
                fill="none"
                stroke="var(--apricot)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <circle cx="312" cy="8" r="2" fill="var(--apricot)" />
            </g>
          </svg>

          <div
            style={{ transform: 'translateZ(24px)' }}
            className="relative flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                <span
                  className={`absolute inset-0 rotate-45 rounded-xl border-2 transition-transform duration-500 group-hover:rotate-[135deg] ${
                    isApricot ? 'border-[var(--apricot)]' : 'border-[var(--teal)]'
                  }`}
                />
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--surface)] ${
                    isApricot ? 'text-[var(--apricot)]' : 'text-[var(--teal)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>

              <div className="min-w-0">
                <span className="block truncate text-[11px] font-bold text-[var(--teal)]">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[var(--muted)]">
                  <span
                    className={`h-2 w-2 rotate-45 transition-transform duration-300 ${
                      isHighlighted ? 'scale-125 bg-[var(--apricot)]' : 'bg-[var(--teal)]'
                    }`}
                  />
                  Diamond #{String(originalIndex + 1).padStart(2, '0')}
                </span>
              </div>
            </div>

            {featured ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--apricot)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--text)]">
                <Sparkles className="h-3 w-3 text-[var(--apricot)]" />
                Flagship
              </span>
            ) : (
              <span className="alpine-chip shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold text-[var(--text)]">
                {project.statusLabel}
              </span>
            )}
          </div>

          {featured && (
            <div style={{ transform: 'translateZ(20px)' }} className="relative mt-6 space-y-2.5">
              <p className="text-xs font-bold text-[var(--teal)]">Key engineering highlights</p>
              <ul className="space-y-2">
                {project.caseStudy.highlights.map((hl, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-glass-strong)] px-3 py-2 text-xs leading-snug text-[var(--text)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--apricot)]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Content & Action Rail */}
        <div
          style={{ transform: 'translateZ(18px)' }}
          className={`relative z-20 flex flex-1 flex-col justify-between p-5 sm:p-6 ${
            featured ? 'lg:col-span-7 lg:p-7' : ''
          }`}
        >
          <div>
            <h3
              className={`heading-3d-sm leading-snug text-[var(--text)] ${
                featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-[1.35rem]'
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-bold text-[var(--teal)] sm:text-sm">
              {project.subtitle}
            </p>
            <p
              className={`mt-3 text-sm leading-relaxed text-[var(--muted)] ${
                featured ? '' : 'line-clamp-3'
              }`}
            >
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="alpine-chip rounded-md px-2.5 py-1 text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
              {extraTechCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenCaseStudy}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs font-bold text-[var(--teal)] transition-colors hover:border-[var(--teal)]"
                >
                  +{extraTechCount} more
                </button>
              )}
            </div>
          </div>

          <div
            style={{ transform: 'translateZ(26px)' }}
            className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4"
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs"
              >
                Live demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
              >
                <Github className="h-3.5 w-3.5 text-[var(--teal)]" />
                GitHub
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}

            <button
              type="button"
              onClick={onOpenCaseStudy}
              className={`ml-auto inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                project.liveUrl
                  ? 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)] hover:text-[var(--teal)]'
                  : 'btn-primary'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Case study
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

export function ProjectsSection({ onHoverProject }: ProjectsSectionProps) {
  const projects = PORTFOLIO_CONFIG.projects;
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'deck'>('grid');
  const [deckIndex, setDeckIndex] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const stageWidthInit = 840;
  const [stageWidth, setStageWidth] = useState(stageWidthInit);
  const deckStageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const reveal = useReveal<HTMLElement>();

  const filteredProjects = useMemo(() => {
    return projects
      .map((project, originalIdx) => ({ project, originalIdx }))
      .filter(({ project }) => filter === 'all' || getProjectVisual(project).group === filter);
  }, [projects, filter]);

  useEffect(() => {
    setDeckIndex(0);
  }, [filter]);

  useEffect(() => {
    if (viewMode !== 'deck') return;
    const active = filteredProjects[Math.min(deckIndex, Math.max(0, filteredProjects.length - 1))];
    if (active) {
      onHoverProject(active.originalIdx);
    }
  }, [viewMode, deckIndex, filteredProjects, onHoverProject]);

  useEffect(() => {
    const el = deckStageRef.current;
    if (!el || viewMode !== 'deck') return;
    const update = () => setStageWidth(el.getBoundingClientRect().width || 840);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewMode]);

  const selectedProject = selectedIndex !== null ? projects[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + projects.length) % projects.length
        );
      }
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % projects.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, projects.length]);

  const deckCount = filteredProjects.length;
  const safeDeckIdx = Math.min(deckIndex, Math.max(0, deckCount - 1));

  const stepDeck = (delta: number) => {
    setDeckIndex((prev) => (prev + delta + deckCount) % deckCount);
  };

  const getDeckOffset = (idx: number) => {
    let diff = idx - safeDeckIdx;
    if (deckCount > 2) {
      if (diff > deckCount / 2) diff -= deckCount;
      if (diff < -deckCount / 2) diff += deckCount;
    }
    return diff;
  };

  return (
    <section
      id="projects"
      ref={reveal.ref}
      className={`reveal relative z-10 py-20 sm:py-28 ${reveal.visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured projects"
            title="Selected AI systems and full-stack platforms"
            description="Every project is linked to a floating 3D diamond over the Karakoram peaks. Hover a card or spin the 3D Deck to light up its diamond on the ridge."
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Filter projects by domain"
              className="segmented-rail"
            >
              {(
                [
                  { id: 'all', label: `All (${projects.length})` },
                  { id: 'vision', label: 'AI & Vision' },
                  { id: 'genai', label: 'GenAI & Data' },
                  { id: 'web', label: 'Web & Apps' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[var(--teal)] text-[var(--teal-contrast)] shadow-sm'
                        : 'text-[var(--muted)] hover:bg-[var(--surface-glass-strong)] hover:text-[var(--text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="segmented-rail">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[var(--teal)] text-[var(--teal-contrast)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                3D Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode('deck')}
                aria-pressed={viewMode === 'deck'}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                  viewMode === 'deck'
                    ? 'bg-[var(--teal)] text-[var(--teal-contrast)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                3D Deck
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map(({ project, originalIdx }, idx) => (
              <ProjectCard3D
                key={project.id}
                project={project}
                originalIndex={originalIdx}
                featured={filter === 'all' && idx === 0}
                isHighlighted={hoveredIdx === originalIdx}
                onHoverChange={(hovered) => {
                  const next = hovered ? originalIdx : -1;
                  setHoveredIdx(next);
                  onHoverProject(next);
                }}
                onOpenCaseStudy={() => setSelectedIndex(originalIdx)}
              />
            ))}
          </div>
        ) : (
          <div
            tabIndex={0}
            data-no-canvas-drag="true"
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                stepDeck(-1);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                stepDeck(1);
              }
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              dragStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              e.stopPropagation();
              if (dragStartX.current === null) return;
              const dx = e.clientX - dragStartX.current;
              dragStartX.current = null;
              if (dx > 48) stepDeck(-1);
              else if (dx < -48) stepDeck(1);
            }}
            className="alpine-panel overflow-hidden rounded-2xl px-3 pt-6 pb-5 select-none focus:outline-none sm:px-6"
          >
            <div
              ref={deckStageRef}
              className="relative mx-auto flex min-h-[470px] w-full max-w-5xl items-center justify-center sm:min-h-[490px]"
              style={{ perspective: '1300px', transformStyle: 'preserve-3d' }}
            >
              {filteredProjects.map(({ project, originalIdx }, idx) => {
                const offset = getDeckOffset(idx);
                const abs = Math.abs(offset);
                const isPhone = stageWidth < 540;
                if (abs > (isPhone ? 1 : 2)) return null;

                const isCenter = offset === 0;
                const step1 = isPhone
                  ? Math.min(130, stageWidth * 0.3)
                  : Math.min(280, stageWidth * 0.31);
                const step2 = Math.min(440, stageWidth * 0.45);
                const tx = offset * (abs === 1 ? step1 : step2);
                const tz = isCenter ? 70 : abs === 1 ? -110 : -230;
                const ry = isCenter ? 0 : offset * (isPhone ? -24 : -32);
                const scale = isCenter ? 1 : abs === 1 ? 0.85 : 0.7;
                const opacity = isCenter ? 1 : abs === 1 ? (isPhone ? 0.5 : 0.78) : 0.38;

                return (
                  <div
                    key={project.id}
                    onClick={() => {
                      if (!isCenter) setDeckIndex(idx);
                    }}
                    style={{
                      transform: `translate3d(${tx.toFixed(1)}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                      opacity,
                      zIndex: 30 - abs * 10,
                    }}
                    className={`absolute w-[min(90%,430px)] transition-[transform,opacity] duration-300 ease-out sm:w-[440px] ${
                      isCenter ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <ProjectCard3D
                      project={project}
                      originalIndex={originalIdx}
                      isHighlighted={isCenter}
                      onHoverChange={() => {}}
                      onOpenCaseStudy={() => setSelectedIndex(originalIdx)}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
              <button
                type="button"
                onClick={() => stepDeck(-1)}
                aria-label="Previous project"
                className="btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs"
              >
                <ChevronLeft className="h-4 w-4 text-[var(--teal)]" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {filteredProjects.map(({ project }, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setDeckIndex(idx)}
                    aria-label={`Select project ${idx + 1}: ${project.title}`}
                    className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                      idx === safeDeckIdx
                        ? 'w-7 bg-[var(--teal)]'
                        : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--muted)]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => stepDeck(1)}
                aria-label="Next project"
                className="btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4 text-[var(--teal)]" />
              </button>
            </div>
          </div>
        )}

        <div className="mt-10 flex justify-start">
          <a
            href={PORTFOLIO_CONFIG.links.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
          >
            <Github className="h-4 w-4 text-[var(--teal)]" />
            Explore more repositories on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Responsive Case Study Dialog with Prev/Next Navigation */}
      {selectedProject && selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="alpine-panel-strong animate-modal-in relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl sm:max-h-[88vh] sm:rounded-2xl"
          >
            <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
            </div>
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[var(--teal)]">
                  <span>Case study · {selectedProject.category}</span>
                  <span className="alpine-chip rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--text)]">
                    {selectedIndex + 1} / {projects.length}
                  </span>
                </div>
                <h3 id="case-study-title" className="heading-3d-sm mt-1 text-xl sm:text-2xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[var(--muted)] sm:text-sm">
                  {selectedProject.subtitle}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + projects.length) % projects.length)
                  }
                  aria-label="Previous project case study"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % projects.length)}
                  aria-label="Next project case study"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 text-sm leading-relaxed sm:px-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                  <h4 className="mb-1.5 text-xs font-bold tracking-wide text-[var(--teal)] uppercase">Overview</h4>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    {selectedProject.caseStudy.overview}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                  <h4 className="mb-1.5 text-xs font-bold tracking-wide text-[var(--teal)] uppercase">Problem statement</h4>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    {selectedProject.caseStudy.problem}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-2.5 text-xs font-bold tracking-wide text-[var(--teal)] uppercase">
                  Architecture and pipeline
                </h4>
                <ol className="space-y-2.5">
                  {selectedProject.caseStudy.architecture.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5 text-sm text-[var(--muted)]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--teal)] font-mono text-[11px] font-extrabold text-[var(--teal-contrast)]">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-bold tracking-wide text-[var(--teal)] uppercase">Key highlights</h4>
                <ul className="space-y-2 text-sm text-[var(--muted)]">
                  {selectedProject.caseStudy.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--apricot)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-bold text-[var(--teal)]">Technology stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="alpine-chip rounded-md px-2.5 py-1 text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
                  >
                    Open live demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
                  >
                    <Github className="h-3.5 w-3.5 text-[var(--teal)]" />
                    View on GitHub
                  </a>
                )}
              </div>
              <span className="hidden text-xs text-[var(--muted)] sm:inline">
                Use Left / Right arrows to browse
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
