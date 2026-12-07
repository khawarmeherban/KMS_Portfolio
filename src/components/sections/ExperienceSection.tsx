import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Award, Briefcase, Cpu, GraduationCap } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ExperienceItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

function getTypeMeta(type: ExperienceItem['type']) {
  switch (type) {
    case 'Work Experience':
      return { icon: Briefcase, badgeClass: 'border-[#4D8DFF]/30 bg-[#4D8DFF]/10 text-[#9AC0FF]' };
    case 'Education & Teaching':
      return { icon: Cpu, badgeClass: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#D8C9FF]' };
    case 'Technical Training':
      return { icon: GraduationCap, badgeClass: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' };
    case 'Completed Training':
      return { icon: Award, badgeClass: 'border-amber-400/30 bg-amber-400/10 text-amber-200' };
  }
}

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Experience & Training"
          title="Software engineering, STEM instruction, operations, and continuous AI training."
          description="A transparent timeline spanning software development, healthcare revenue cycle operations, robotics education, and completed technical training programs."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          {/* Base timeline track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-white/[0.08] sm:left-6"
          />
          {/* Scroll-drawn glowing timeline spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute top-2 bottom-2 left-4 w-[2px] origin-top bg-gradient-to-b from-[#4D8DFF] via-[#8B5CF6] to-[#38BDF8] shadow-[0_0_16px_rgba(77,141,255,0.65)] sm:left-[23.5px]"
          />

          <div className="space-y-7">
            {PORTFOLIO_CONFIG.experiences.map((item, idx) => {
              const { icon: Icon, badgeClass } = getTypeMeta(item.type);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="relative pl-12 sm:pl-16"
                >
                  {/* Timeline node */}
                  <div className="absolute top-6 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#4D8DFF]/40 bg-[#080B12] text-[#4D8DFF] shadow-[0_0_24px_rgba(77,141,255,0.28)] sm:left-2">
                    <Icon className="h-3.5 w-3.5" />
                  </div>

                  <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold text-[#F5F7FA]">{item.organization}</h3>
                        <p className="mt-0.5 text-sm font-medium text-[#4D8DFF]">{item.role}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-3 py-1 font-mono text-[11px] ${badgeClass}`}>
                          {item.type}
                        </span>
                        <span className="rounded-full border border-white/10 bg-[#080B12]/70 px-3 py-1 font-mono text-[11px] text-[#929BAC]">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">{item.summary}</p>

                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm text-[#929BAC]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
