import { motion } from 'framer-motion';
import { BookHeart, CheckCircle2, Users } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

export function CommunitySection() {
  const { community } = PORTFOLIO_CONFIG;

  return (
    <section id="community" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Education & Community Impact"
          title="Contributing to educational growth and STEM awareness."
          description="Technology creates its greatest impact when knowledge is shared openly with learners and communities."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#8B5CF6]/12 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-3.5 py-1.5 font-mono text-xs text-[#D8C9FF]">
                <BookHeart className="h-4 w-4 text-[#8B5CF6]" />
                <span>Community Education</span>
              </div>

              <h3 className="text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                {community.organization}
              </h3>
              <p className="mt-1.5 text-base font-medium text-[#4D8DFF]">{community.initiative}</p>
              <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1]">{community.summary}</p>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#080B12]/70 px-4 py-3 text-xs text-[#929BAC]">
                <Users className="h-4 w-4 text-[#4D8DFF]" />
                <span>Mentorship, academic support & digital literacy</span>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {community.contributions.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-[#080B12]/65 p-4 transition-colors hover:border-[#4D8DFF]/35"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4D8DFF]" />
                  <span className="text-sm leading-relaxed text-[#CBD5E1]">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
