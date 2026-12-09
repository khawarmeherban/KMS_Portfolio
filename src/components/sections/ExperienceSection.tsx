/**
 * Section 3 (Experience & Training): Interactive 3D Expedition Ascent on the left paired with
 * a sticky Live Ridge Telemetry HUD on the right, synced to the 3D tents along the summit route.
 * Libraries:
 * - react: Accordion, filter, and 3D mouse-tilt state.
 * - lucide-react: Role, camp, elevation, and navigation icons.
 */
import { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  GraduationCap,
  Mountain,
  Tent,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type ExperienceItem } from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';
import { useTilt3D } from '../../hooks/useTilt3D';
import { SectionHeading } from '../ui/SectionHeading';

interface ExperienceSectionProps {
  onActiveExperience: (index: number) => void;
}

type ExpFilter = 'all' | 'work' | 'teaching' | 'training';

function getTypeMeta(type: ExperienceItem['type']) {
  switch (type) {
    case 'Work Experience':
      return { icon: Briefcase, group: 'work' as const, accent: 'teal' as const, elevation: '4,200 m' };
    case 'Education & Teaching':
      return { icon: Cpu, group: 'teaching' as const, accent: 'apricot' as const, elevation: '5,600 m' };
    case 'Technical Training':
      return { icon: GraduationCap, group: 'training' as const, accent: 'apricot' as const, elevation: '7,400 m' };
    case 'Completed Training':
      return { icon: Award, group: 'training' as const, accent: 'teal' as const, elevation: '6,500 m' };
  }
}

const CAMP_ELEVATIONS = ['3,800 m', '4,650 m', '5,400 m', '6,250 m', '7,100 m', '8,120 m'];

function CampCard3D({
  item,
  campIndex,
  isOpen,
  onToggle,
  onHover,
}: {
  item: ExperienceItem;
  campIndex: number;
  isOpen: boolean;
  onToggle: () => void;
  onHover: (hovered: boolean) => void;
}) {
  const tilt = useTilt3D<HTMLElement>({ maxTilt: 4.5, scale: 1.008 });
  const meta = getTypeMeta(item.type);
  const Icon = meta.icon;
  const isApricot = meta.accent === 'apricot';
  const elevation = CAMP_ELEVATIONS[campIndex] ?? meta.elevation;

  return (
    <div
      data-no-canvas-drag="true"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => {
        onHover(false);
        tilt.onMouseLeave();
      }}
      className="relative pl-10 sm:pl-12"
    >
      {/* 3D Waypoint Node on the Ascent Spine */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Select Camp 0${campIndex + 1}: ${item.organization}`}
        className={`absolute top-5 left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-[11px] font-extrabold transition-[transform,background-color,border-color] duration-300 ${
          isOpen
            ? 'scale-110 border-[var(--apricot)] bg-[var(--apricot)] text-[var(--apricot-ink)] shadow-md'
            : 'border-[var(--teal)] bg-[var(--surface-glass-strong)] text-[var(--teal)] hover:scale-105'
        }`}
      >
        {isOpen && (
          <span
            aria-hidden="true"
            className="animate-pulse-ring pointer-events-none absolute -inset-1.5 rounded-full border-2 border-[var(--apricot)]"
          />
        )}
        0{campIndex + 1}
      </button>

      <article
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        className={`alpine-panel tilt-card relative overflow-hidden rounded-2xl ${
          isOpen
            ? 'ring-2 ring-[var(--apricot)]/75'
            : 'hover:border-[var(--teal)]'
        }`}
      >
        {/* Subtle topographic corner rings */}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 140"
          className="pointer-events-none absolute -top-6 -right-6 h-28 w-28 opacity-15"
        >
          <circle cx="70" cy="70" r="58" fill="none" stroke="var(--teal)" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="70" cy="70" r="36" fill="none" stroke="var(--apricot)" strokeWidth="1" />
        </svg>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="relative flex w-full items-start justify-between gap-3 p-4.5 text-left sm:p-5.5"
        >
          <div className="flex min-w-0 items-start gap-3.5">
            <span
              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 bg-[var(--surface)] transition-transform duration-300 ${
                isOpen ? 'scale-105' : ''
              } ${
                isApricot
                  ? 'border-[var(--apricot)] text-[var(--apricot)]'
                  : 'border-[var(--teal)] text-[var(--teal)]'
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[var(--teal)]">
                  <Tent className="h-3 w-3 text-[var(--apricot)]" />
                  Camp 0{campIndex + 1} · {elevation}
                </span>
                <span className="text-[11px] font-semibold text-[var(--muted)]">· {item.type}</span>
              </div>

              <h3 className="heading-3d-sm mt-1.5 text-lg leading-snug text-[var(--text)] sm:text-xl">
                {item.organization}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold text-[var(--teal)] sm:text-sm">{item.role}</p>
                <span className="alpine-chip rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--muted)]">
                  {item.period}
                </span>
              </div>
            </div>
          </div>

          <span
            className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--teal)] transition-transform duration-300 ${
              isOpen ? 'rotate-180 border-[var(--teal)] bg-[var(--teal)] text-[var(--teal-contrast)]' : ''
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </span>
        </button>

        {/* Smooth 3D accordion drawer */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4.5 pt-4 pb-5 sm:px-5.5 sm:pb-6">
              <p className="text-sm leading-relaxed font-medium text-[var(--text)]">
                {item.summary}
              </p>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.highlights.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-glass-strong)] p-3 text-xs leading-relaxed text-[var(--muted)]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--apricot)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {item.programUrl && (
                <div className="mt-4 flex justify-end border-t border-[var(--border)] pt-3">
                  <a
                    href={item.programUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
                  >
                    <span>{item.programLabel ?? 'View program'}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--teal)]" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export function ExperienceSection({ onActiveExperience }: ExperienceSectionProps) {
  const experiences = PORTFOLIO_CONFIG.experiences;
  const [expandedIdx, setExpandedIdx] = useState<number>(0);
  const [filter, setFilter] = useState<ExpFilter>('all');

  const filteredItems = useMemo(() => {
    return experiences
      .map((item, originalIdx) => ({ item, originalIdx }))
      .filter(({ item }) => filter === 'all' || getTypeMeta(item.type).group === filter);
  }, [experiences, filter]);

  const selectCamp = (originalIdx: number) => {
    setExpandedIdx(originalIdx);
    onActiveExperience(originalIdx);
  };

  const toggleCamp = (originalIdx: number) => {
    const next = expandedIdx === originalIdx ? -1 : originalIdx;
    setExpandedIdx(next);
    onActiveExperience(next);
  };

  const stepCamp = (delta: number) => {
    const currentPos = filteredItems.findIndex((x) => x.originalIdx === expandedIdx);
    const nextPos =
      currentPos < 0
        ? 0
        : (currentPos + delta + filteredItems.length) % filteredItems.length;
    selectCamp(filteredItems[nextPos].originalIdx);
  };

  const activeCamp = expandedIdx >= 0 ? experiences[expandedIdx] : experiences[0];
  const activeCampNum = expandedIdx >= 0 ? expandedIdx : 0;
  const activeFilteredIdx = Math.max(
    0,
    filteredItems.findIndex((x) => x.originalIdx === activeCampNum)
  );
  const spineScaleY =
    filteredItems.length > 0
      ? Math.min(1, (activeFilteredIdx + 1) / filteredItems.length)
      : 0;
  const reveal = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={reveal.ref}
      className={`reveal relative z-10 py-20 sm:py-28 ${reveal.visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Experience and training"
              title="Route up the mountain"
              description="Each camp along the Karakoram summit route corresponds to a career role or AI training milestone. Select a camp to light up its 3D tent on the ridge."
            />

            {/* Filter & Step Controls */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter experience camps"
                className="segmented-rail"
              >
                {(
                  [
                    { id: 'all', label: `All camps (${experiences.length})` },
                    { id: 'work', label: 'Work' },
                    { id: 'teaching', label: 'Teaching' },
                    { id: 'training', label: 'AI Training' },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setFilter(tab.id);
                        const firstMatch = experiences.findIndex(
                          (item) => tab.id === 'all' || getTypeMeta(item.type).group === tab.id
                        );
                        if (firstMatch >= 0) selectCamp(firstMatch);
                      }}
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

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepCamp(-1)}
                  aria-label="Previous camp"
                  className="btn-secondary flex h-8 w-8 items-center justify-center rounded-lg"
                >
                  <ChevronLeft className="h-4 w-4 text-[var(--teal)]" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCamp(1)}
                  aria-label="Next camp"
                  className="btn-secondary flex h-8 w-8 items-center justify-center rounded-lg"
                >
                  <ChevronRight className="h-4 w-4 text-[var(--teal)]" />
                </button>
              </div>
            </div>

            {/* 3D Vertical Ascent Timeline */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute top-6 bottom-6 left-[15px] w-0.5 bg-[var(--border)]"
              />
              <div
                aria-hidden="true"
                style={{
                  transform: `scaleY(${spineScaleY.toFixed(4)})`,
                }}
                className="absolute top-6 bottom-6 left-[15px] w-0.5 origin-top bg-[var(--teal)] transition-transform duration-500 ease-out"
              />

              <div className="space-y-4">
                {filteredItems.map(({ item, originalIdx }) => (
                  <CampCard3D
                    key={item.id}
                    item={item}
                    campIndex={originalIdx}
                    isOpen={expandedIdx === originalIdx}
                    onToggle={() => toggleCamp(originalIdx)}
                    onHover={(hovered) =>
                      onActiveExperience(hovered ? originalIdx : expandedIdx)
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Sticky Alpine Route HUD leaving the 3D mountain tents clear below */}
          <div className="hidden lg:col-span-5 lg:sticky lg:top-24 lg:flex lg:flex-col lg:items-end">
            <div
              data-no-canvas-drag="true"
              className="alpine-panel w-full max-w-sm rounded-2xl p-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--teal)]">
                  <Mountain className="h-4 w-4 text-[var(--apricot)]" />
                  Live ridge telemetry
                </span>
                <span className="font-mono text-xs font-bold text-[var(--apricot)]">
                  {CAMP_ELEVATIONS[activeCampNum] ?? '5,800 m'}
                </span>
              </div>

              <div className="mt-3.5">
                <p className="text-[11px] font-bold text-[var(--muted)]">
                  Active Camp 0{activeCampNum + 1} · {activeCamp.period}
                </p>
                <h3 className="heading-3d-sm mt-1 text-lg text-[var(--text)]">
                  {activeCamp.organization}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[var(--teal)]">
                  {activeCamp.role}
                </p>
              </div>

              {/* Interactive Elevation Profile Ridge */}
              <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3">
                <svg
                  viewBox="0 0 260 66"
                  className="h-16 w-full"
                  role="group"
                  aria-label="Camp elevation selector"
                >
                  <path
                    d="M 10 56 L 52 46 L 94 38 L 136 28 L 178 20 L 220 12 L 250 18"
                    fill="none"
                    stroke="var(--border-strong)"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                    className="animate-signal-dash"
                  />
                  <path
                    d="M 10 56 L 52 46 L 94 38 L 136 28 L 178 20 L 220 12"
                    fill="none"
                    stroke="var(--teal)"
                    strokeWidth="2.5"
                    strokeDasharray="240"
                    strokeDashoffset={240 - ((activeCampNum + 1) / experiences.length) * 240}
                    className="transition-[stroke-dashoffset] duration-500"
                  />
                  {experiences.map((exp, idx) => {
                    const cx = 18 + idx * 40;
                    const cy = 54 - idx * 8;
                    const isCurrent = idx === activeCampNum;
                    return (
                      <g
                        key={exp.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Camp 0${idx + 1}: ${exp.organization}`}
                        aria-pressed={isCurrent}
                        onClick={() => selectCamp(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            selectCamp(idx);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isCurrent ? 6.5 : 4.5}
                          fill={isCurrent ? 'var(--apricot)' : 'var(--surface)'}
                          stroke={isCurrent ? 'var(--apricot)' : 'var(--teal)'}
                          strokeWidth="2"
                        />
                      </g>
                    );
                  })}
                </svg>
                <div className="mt-1 flex items-center justify-between font-mono text-[11px] font-semibold text-[var(--muted)]">
                  <span>Base Camp 01</span>
                  <span>Summit Camp 0{experiences.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
