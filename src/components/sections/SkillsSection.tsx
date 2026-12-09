/**
 * Section 4 (Skills & Services): Pairs the lazy-loaded 3D Skill Gyroscope with segmented
 * discipline filters, spotlighted skill category cards, and editorial service cards below.
 */
import { lazy, Suspense, useMemo, useState } from 'react';
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Palette,
  Sparkles,
  Video,
  Webhook,
  Workflow,
  Wrench,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type ServiceItem } from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';
import { useTilt3D } from '../../hooks/useTilt3D';
import { SectionHeading } from '../ui/SectionHeading';
import type { SkillNodeInput } from '../ui/SkillWordSphere';

const SkillWordSphere = lazy(() =>
  import('../ui/SkillWordSphere').then((m) => ({ default: m.SkillWordSphere }))
);

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Database,
  ai: Brain,
  tools: Wrench,
  design: Palette,
  content: Video,
};

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof Brain> = {
  brain: Brain,
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  webhook: Webhook,
  workflow: Workflow,
  cpu: Cpu,
};

function ServiceCard3D({ service, isLast }: { service: ServiceItem; isLast: boolean }) {
  const Icon = SERVICE_ICONS[service.icon];
  const tilt = useTilt3D<HTMLElement>({ maxTilt: isLast ? 3.5 : 6, scale: 1.01 });

  return (
    <article
      ref={tilt.ref}
      data-no-canvas-drag="true"
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      className={`alpine-panel tilt-card flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 ${
        isLast
          ? 'border-l-4 border-l-[var(--apricot)] sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8'
          : ''
      }`}
    >
      <div className={isLast ? 'relative z-[3] lg:flex lg:items-start lg:gap-4' : 'relative z-[3]'}>
        <div className="mb-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--teal)] lg:mb-0">
          <Icon className="h-5 w-5" />
        </div>
        <div className={isLast ? '' : 'lg:mt-4'}>
          {isLast && (
            <span className="mb-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--apricot)] uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[var(--apricot)]" />
                <span className="relative h-2 w-2 rounded-full bg-[var(--apricot)]" />
              </span>
              Featured Specialty
            </span>
          )}
          <h4 className="heading-3d-sm text-lg text-[var(--text)]">{service.title}</h4>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
            {service.description}
          </p>
        </div>
      </div>

      <div
        className={`relative z-[3] mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3.5 ${
          isLast ? 'lg:mt-0 lg:shrink-0 lg:border-t-0 lg:pt-0' : ''
        }`}
      >
        {service.focusTags.map((tag) => (
          <span
            key={tag}
            className="alpine-chip rounded-md px-2.5 py-1 text-xs font-semibold"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export function SkillsSection() {
  const { skillCategories, services } = PORTFOLIO_CONFIG;
  const [hoveredCategoryId, setHoveredCategoryId] = useState<string | null>(null);
  const [pinnedCategoryId, setPinnedCategoryId] = useState<string | null>(null);
  const reveal = useReveal<HTMLElement>();

  const activeCategoryId = hoveredCategoryId ?? pinnedCategoryId;

  const allSkillNodes = useMemo<SkillNodeInput[]>(() => {
    const seen = new Set<string>();
    const list: SkillNodeInput[] = [];
    for (const cat of skillCategories) {
      for (const skill of cat.skills) {
        if (!seen.has(skill)) {
          seen.add(skill);
          list.push({ word: skill, categoryId: cat.id, categoryLabel: cat.label });
        }
      }
    }
    return list;
  }, [skillCategories]);

  const activeCategory = useMemo(
    () => skillCategories.find((c) => c.id === activeCategoryId) ?? null,
    [activeCategoryId, skillCategories]
  );

  const handleSelectWord = (word: string) => {
    const owner = skillCategories.find((c) => c.skills.includes(word));
    if (owner) {
      setPinnedCategoryId((prev) => (prev === owner.id ? null : owner.id));
    }
  };

  return (
    <section
      id="skills"
      ref={reveal.ref}
      className={`reveal relative z-10 py-20 sm:py-28 ${reveal.visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Skills and services"
          title="Tools, frameworks, AI, and content creation"
          description="Drag the 3D skill sphere to explore my full stack — hover or click any discipline to spotlight its skills on the globe."
        />

        <div className="mb-6">
          <div className="segmented-rail" role="tablist" aria-label="Spotlight skill discipline">
            <button
              type="button"
              role="tab"
              aria-selected={pinnedCategoryId === null}
              onClick={() => setPinnedCategoryId(null)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                pinnedCategoryId === null
                  ? 'bg-[var(--teal)] text-[var(--teal-contrast)] shadow-sm'
                  : 'text-[var(--muted)] hover:bg-[var(--surface-glass-strong)] hover:text-[var(--text)]'
              }`}
            >
              All ({allSkillNodes.length})
            </button>
            {skillCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Code2;
              const isPinned = pinnedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isPinned}
                  onClick={() => setPinnedCategoryId((prev) => (prev === cat.id ? null : cat.id))}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    isPinned
                      ? 'bg-[var(--teal)] text-[var(--teal-contrast)] shadow-sm'
                      : 'text-[var(--muted)] hover:bg-[var(--surface-glass-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <Suspense
              fallback={
                <div className="alpine-panel flex h-[430px] items-center justify-center rounded-2xl font-mono text-xs text-[var(--muted)]">
                  Loading 3D skill gyroscope...
                </div>
              }
            >
              <SkillWordSphere
                nodes={allSkillNodes}
                highlightedWords={activeCategory?.skills ?? []}
                activeLabel={activeCategory?.label}
                onSelectWord={handleSelectWord}
              />
            </Suspense>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {skillCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] || Code2;
              const isSelected = activeCategoryId === category.id;
              const isDimmed = Boolean(activeCategoryId) && !isSelected;
              const isLastOdd =
                skillCategories.length % 2 === 1 && idx === skillCategories.length - 1;
              return (
                <article
                  key={category.id}
                  data-no-canvas-drag="true"
                  onMouseEnter={() => setHoveredCategoryId(category.id)}
                  onMouseLeave={() => setHoveredCategoryId(null)}
                  onClick={() =>
                    setPinnedCategoryId((prev) => (prev === category.id ? null : category.id))
                  }
                  className={`alpine-panel cursor-pointer rounded-2xl p-5 transition-[opacity,transform,border-color,box-shadow] duration-250 ${
                    isSelected ? 'ring-2 ring-[var(--apricot)]' : ''
                  } ${isDimmed ? 'opacity-60 hover:opacity-100' : 'opacity-100'} ${
                    isLastOdd ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-[var(--surface)] transition-colors ${
                          isSelected
                            ? 'border-[var(--apricot)] text-[var(--apricot)]'
                            : 'border-[var(--border)] text-[var(--teal)]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="heading-3d-sm text-base text-[var(--text)] sm:text-lg">
                        {category.label}
                      </h3>
                    </div>
                    <span className="alpine-chip rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-[var(--teal)]">
                      {category.skills.length}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {category.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-md border px-2 py-0.5 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-[var(--teal)]/45 bg-[var(--teal)]/12 text-[var(--teal)]'
                            : 'alpine-chip'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-16">
          <h3 className="heading-3d-sm mb-6 text-2xl text-[var(--text)] sm:text-3xl">
            What I build and teach
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <ServiceCard3D
                key={service.id}
                service={service}
                isLast={idx === services.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
