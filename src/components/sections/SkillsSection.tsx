import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Brain, Code2, Database, Layout, Palette, Wrench } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const SkillsClusterScene = lazy(() => import('../three/SkillsClusterScene'));

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Database,
  ai: Brain,
  tools: Wrench,
  design: Palette,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { skillCategories, marqueeTech } = PORTFOLIO_CONFIG;

  const visibleCategories =
    activeCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Tools, frameworks, and AI foundations I build with."
          description="Organized by engineering discipline — focused on real-world application across software systems, machine learning, and modern web interfaces."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
              activeCategory === 'all'
                ? 'bg-[#4D8DFF] text-white shadow-[0_8px_24px_-6px_rgba(77,141,255,0.65)]'
                : 'border border-white/10 bg-[#101827]/70 text-[#929BAC] hover:border-[#4D8DFF]/40 hover:text-[#F5F7FA]'
            }`}
          >
            All Disciplines
          </button>
          {skillCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  selected
                    ? 'bg-[#4D8DFF] text-white shadow-[0_8px_24px_-6px_rgba(77,141,255,0.65)]'
                    : 'border border-white/10 bg-[#101827]/70 text-[#929BAC] hover:border-[#4D8DFF]/40 hover:text-[#F5F7FA]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Main Grid: Skill Cards + 3D Floating Skill Object */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            <AnimatePresence mode="popLayout">
              {visibleCategories.map((category) => {
                const Icon = CATEGORY_ICONS[category.id] || Code2;
                return (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className={`glass-panel glass-panel-hover rounded-3xl p-6 ${
                      visibleCategories.length === 1 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#4D8DFF]/25 bg-[#4D8DFF]/10 text-[#4D8DFF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#F5F7FA]">{category.label}</h3>
                        <p className="text-xs text-[#929BAC]">{category.skills.length} technologies</p>
                      </div>
                    </div>

                    <p className="mb-5 text-sm leading-relaxed text-[#929BAC]">{category.summary}</p>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-white/[0.08] bg-[#080B12]/70 px-3 py-1.5 font-mono text-xs text-[#E2E8F0] transition-colors hover:border-[#4D8DFF]/45 hover:text-[#9AC0FF]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* 3D Interactive Skill Cluster Card */}
          <div className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 lg:sticky lg:top-28 lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#4D8DFF] uppercase">
                3D Stack Polyhedron
              </p>
              <h3 className="mt-1.5 text-xl font-semibold text-[#F5F7FA]">
                {activeCategory === 'all'
                  ? 'Full-Stack & AI Ecosystem'
                  : skillCategories.find((c) => c.id === activeCategory)?.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#929BAC]">
                Select any discipline filter to inspect the technologies across my engineering workflow.
              </p>
            </div>

            <div className="my-4 h-64 w-full sm:h-72">
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center">
                    <div className="h-36 w-36 rounded-2xl border border-[#4D8DFF]/25 bg-[#080B12]/50 animate-pulse" />
                  </div>
                }
              >
                <SkillsClusterScene activeCategory={activeCategory} />
              </Suspense>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] text-[#929BAC]">
              <span>Interactive WebGL</span>
              <span className="text-[#8B5CF6]">
                {visibleCategories.reduce((acc, cat) => acc + cat.skills.length, 0)} technologies
              </span>
            </div>
          </div>
        </div>

        {/* Animated Technology Marquee */}
        <div className="relative mt-14 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#101827]/45 py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080B12] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080B12] to-transparent" />
          <div className="animate-marquee flex items-center gap-4">
            {[...marqueeTech, ...marqueeTech].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-[#080B12]/70 px-4 py-1.5 font-mono text-xs text-[#CBD5E1]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#4D8DFF]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
