import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Layers, Sparkles, Webhook, Workflow } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ServiceItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const ICON_MAP: Record<ServiceItem['icon'], typeof Brain> = {
  brain: Brain,
  layers: Layers,
  sparkles: Sparkles,
  database: Database,
  webhook: Webhook,
  workflow: Workflow,
  cpu: Cpu,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="What I Do"
          title="Areas of engineering focus and collaboration."
          description="Core technical domains where I design, prototype, and build intelligent digital products and educational experiences."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            const isFullWidthFeature = idx === PORTFOLIO_CONFIG.services.length - 1;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`glass-panel glass-panel-hover group flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                  isFullWidthFeature
                    ? 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8'
                    : ''
                }`}
              >
                <div className={isFullWidthFeature ? 'lg:flex lg:items-start lg:gap-5' : ''}>
                  <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#4D8DFF]/25 bg-gradient-to-br from-[#4D8DFF]/15 to-[#8B5CF6]/15 text-[#4D8DFF] transition-transform duration-300 group-hover:scale-105 lg:mb-0">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className={isFullWidthFeature ? '' : 'lg:mt-5'}>
                    <h3 className="text-lg font-semibold text-[#F5F7FA] sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#929BAC]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4 ${
                    isFullWidthFeature ? 'lg:mt-0 lg:shrink-0 lg:border-t-0 lg:pt-0' : ''
                  }`}
                >
                  {service.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.07] bg-[#080B12]/70 px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
