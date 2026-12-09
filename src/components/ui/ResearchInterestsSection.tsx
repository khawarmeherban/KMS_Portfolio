/**
 * Interactive 3D Research Interests & Technical Exploration section.
 * Presents academic research directions (AI, ML, Deep Learning, Generative AI, LLMs,
 * Computer Vision, and AI Engineering & Research) with an interactive Research Constellation
 * Map, domain filters, and tactile 3D-tilting cards with pointer-tracking specular sheen.
 * Libraries:
 * - react: Filter, active node highlight, and per-card 3D mouse-tilt state.
 * - lucide-react: Technical domain icons.
 */
import { useMemo, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Compass,
  Cpu,
  FlaskConical,
  Globe2,
  GraduationCap,
  HelpCircle,
  Layers,
  MessageSquareCode,
  Network,
  ScanEye,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type ResearchInterestItem } from '../../data/portfolio';
import { useTilt3D } from '../../hooks/useTilt3D';

type ResearchFilter = 'all' | 'primary' | 'applied';

const ICON_MAP: Record<ResearchInterestItem['icon'], typeof Brain> = {
  brain: Brain,
  ml: Sliders,
  dl: Network,
  genai: Sparkles,
  llm: MessageSquareCode,
  cv: ScanEye,
  engineering: Cpu,
  multimodal: Layers,
  impact: Globe2,
};

function ResearchCard3D({
  item,
  isFocused,
  fullWidth = false,
  onFocus,
}: {
  item: ResearchInterestItem;
  isFocused: boolean;
  fullWidth?: boolean;
  onFocus: (focused: boolean) => void;
}) {
  const tilt = useTilt3D<HTMLElement>({ maxTilt: fullWidth ? 3.5 : 6, scale: 1.01 });
  const Icon = ICON_MAP[item.icon];

  return (
    <div
      onMouseEnter={() => onFocus(true)}
      onMouseLeave={() => {
        onFocus(false);
        tilt.onMouseLeave();
      }}
      className={`group h-full ${fullWidth ? 'md:col-span-2 lg:col-span-3' : ''}`}
    >
      <article
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        className={`tilt-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5 shadow-sm hover:shadow-md ${
          isFocused ? 'ring-2 ring-[var(--apricot)]/80' : 'hover:border-[var(--teal)]'
        }`}
      >
        <div className="relative z-[3]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 bg-[var(--surface)] transition-transform duration-300 group-hover:scale-105 ${
                  item.primary
                    ? 'border-[var(--apricot)] text-[var(--apricot)]'
                    : 'border-[var(--teal)] text-[var(--teal)]'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h4 className="heading-3d-sm text-base leading-snug text-[var(--text)] sm:text-lg">
                  {item.title}
                </h4>
              </div>
            </div>

            {item.primary ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--apricot)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--apricot)]" />
                Primary
              </span>
            ) : (
              <span className="alpine-chip shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--teal)]">
                Applied
              </span>
            )}
          </div>

          <ul
            className={`mt-4 gap-2 ${
              fullWidth ? 'grid sm:grid-cols-2 lg:grid-cols-3' : 'space-y-2'
            }`}
          >
            {item.topics.map((topic, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-glass-strong)] px-3 py-2 text-xs leading-relaxed text-[var(--muted)]"
              >
                <CheckCircle2
                  className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                    item.primary ? 'text-[var(--apricot)]' : 'text-[var(--teal)]'
                  }`}
                />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

export function ResearchInterestsSection() {
  const { researchInterests } = PORTFOLIO_CONFIG;
  const [filter, setFilter] = useState<ResearchFilter>('all');
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (filter === 'primary') return researchInterests.items.filter((i) => i.primary);
    if (filter === 'applied') return researchInterests.items.filter((i) => !i.primary);
    return researchInterests.items;
  }, [filter, researchInterests.items]);

  const primaryCount = researchInterests.items.filter((i) => i.primary).length;
  const appliedCount = researchInterests.items.length - primaryCount;

  return (
    <div data-no-canvas-drag="true" className="alpine-panel rounded-2xl p-5 sm:p-8">
      {/* Header + Interactive Filter Controls */}
      <div className="flex flex-col gap-5 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <FlaskConical className="h-4 w-4 text-[var(--apricot)]" />
              <span>02 · Academic direction &amp; exploration</span>
            </span>
            <span className="alpine-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-sans text-[11px] font-bold tracking-normal text-[var(--text)] normal-case">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--teal)]" />
              {researchInterests.mscTarget}
            </span>
          </div>
          <h3 className="heading-3d-sm text-2xl text-[var(--text)] sm:text-[1.85rem]">
            {researchInterests.heading}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
            {researchInterests.intro}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter research interests"
          className="segmented-rail shrink-0"
        >
          {(
            [
              { id: 'all', label: `All (${researchInterests.items.length})` },
              { id: 'primary', label: `Primary Focus (${primaryCount})` },
              { id: 'applied', label: `Applied Systems (${appliedCount})` },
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
      </div>

      {/* Guiding Graduate Research Questions */}
      <div className="mt-6 rounded-2xl border border-[var(--border)] border-l-[4px] border-l-[var(--apricot)] bg-[var(--surface-subtle)] p-5">
        <div className="mb-3.5 flex items-center gap-2 text-xs font-extrabold tracking-wide text-[var(--teal)] uppercase">
          <HelpCircle className="h-4 w-4 text-[var(--apricot)]" />
          <span>Guiding research questions for MS study</span>
        </div>
        <div className="grid gap-3.5 md:grid-cols-3">
          {researchInterests.researchQuestions.map((rq, idx) => (
            <div
              key={rq.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-glass-strong)] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[var(--teal)]">{rq.domain}</span>
                <span className="font-mono text-[11px] font-extrabold text-[var(--apricot)]">
                  RQ 0{idx + 1}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed font-medium text-[var(--text)]">
                “{rq.question}”
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Domain Node Bar synced with the 3D cards */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {researchInterests.items.map((item) => {
          const isHit = focusedId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setFocusedId(item.id)}
              onMouseLeave={() => setFocusedId(null)}
              onClick={() => {
                setFilter('all');
                setFocusedId((prev) => (prev === item.id ? null : item.id));
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition-[border-color,background-color,color] duration-200 ${
                isHit
                  ? 'border-[var(--apricot)] bg-[var(--apricot)] text-[var(--apricot-ink)]'
                  : item.primary
                    ? 'border-[var(--border)] bg-[var(--surface-glass-strong)] text-[var(--text)] hover:border-[var(--apricot)]'
                    : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--text)]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isHit
                    ? 'bg-[var(--apricot-ink)]'
                    : item.primary
                      ? 'bg-[var(--apricot)]'
                      : 'bg-[var(--teal)]'
                }`}
              />
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* 3D Research Interest Cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <ResearchCard3D
            key={item.id}
            item={item}
            isFocused={focusedId === item.id}
            onFocus={(focused) => setFocusedId(focused ? item.id : null)}
          />
        ))}
      </div>

      {/* Research Methodology & Experimental Readiness */}
      <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5">
        <div className="mb-3.5 flex items-center gap-2 text-xs font-extrabold tracking-wide text-[var(--teal)] uppercase">
          <Compass className="h-4 w-4 text-[var(--apricot)]" />
          <span>Experimental & methodological readiness</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {researchInterests.methodology.map((m) => (
            <div
              key={m.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-glass-strong)] p-3.5"
            >
              <h5 className="text-xs font-extrabold text-[var(--text)]">{m.title}</h5>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-5 border-t border-[var(--border)] pt-4 text-xs font-semibold text-[var(--muted)]">
        {researchInterests.note}
      </p>
    </div>
  );
}
