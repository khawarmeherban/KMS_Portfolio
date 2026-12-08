import { useState } from 'react';
import { Award, Briefcase, ChevronDown, Cpu, GraduationCap, Tent } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ExperienceItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface ExperienceSectionProps {
  onActiveExperience: (index: number) => void;
}

function getTypeIcon(type: ExperienceItem['type']) {
  switch (type) {
    case 'Work Experience':
      return Briefcase;
    case 'Education & Teaching':
      return Cpu;
    case 'Technical Training':
      return GraduationCap;
    case 'Completed Training':
      return Award;
  }
}

export function ExperienceSection({ onActiveExperience }: ExperienceSectionProps) {
  const [expandedIdx, setExpandedIdx] = useState<number>(0);

  const toggleItem = (idx: number) => {
    const next = expandedIdx === idx ? -1 : idx;
    setExpandedIdx(next);
    onActiveExperience(next);
  };

  return (
    <section id="experience" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Experience and training"
              title="Route up the mountain"
              description="Each camp along the summit route corresponds to a role or technical training milestone. Expand a panel to inspect highlights and light up its tent on the ridge."
            />

            <div className="space-y-3.5">
              {PORTFOLIO_CONFIG.experiences.map((item, idx) => {
                const Icon = getTypeIcon(item.type);
                const isOpen = expandedIdx === idx;
                return (
                  <article
                    key={item.id}
                    data-no-canvas-drag="true"
                    onMouseEnter={() => onActiveExperience(idx)}
                    onMouseLeave={() => onActiveExperience(expandedIdx)}
                    className="alpine-panel overflow-hidden rounded-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--teal)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-[var(--teal)]">
                              Camp 0{idx + 1} · {item.type}
                            </span>
                            <span className="text-xs font-semibold text-[var(--muted)]">
                              {item.period}
                            </span>
                          </div>
                          <h3 className="heading-3d-sm mt-1 text-lg text-[var(--text)] sm:text-xl">
                            {item.organization}
                          </h3>
                          <p className="text-sm font-semibold text-[var(--muted)]">{item.role}</p>
                        </div>
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--teal)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-[var(--border)] px-5 pt-4 pb-5 sm:px-6 sm:pb-6">
                        <p className="text-sm leading-relaxed text-[var(--text)]">{item.summary}</p>
                        <ul className="mt-4 space-y-2">
                          {item.highlights.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-sm text-[var(--muted)]"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--apricot)]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:sticky lg:top-28 lg:flex lg:flex-col lg:items-end lg:pt-4">
            <div className="alpine-panel inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text)]">
              <Tent className="h-4 w-4 text-[var(--apricot)]" />
              <span>
                {expandedIdx >= 0
                  ? `Camp 0${expandedIdx + 1}: ${PORTFOLIO_CONFIG.experiences[expandedIdx].organization}`
                  : 'Select a camp to highlight on the ridge'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
