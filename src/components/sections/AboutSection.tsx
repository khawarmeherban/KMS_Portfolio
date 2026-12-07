import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Cpu, Globe2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { about, brand } = PORTFOLIO_CONFIG;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-milestone', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-timeline',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering at the intersection of AI, software craftsmanship, and education."
          description={brand.secondaryTagline}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="glass-panel flex flex-col overflow-hidden rounded-3xl lg:col-span-4"
          >
            <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#101827]">
              <img
                src={brand.portraits.studio}
                alt="Khawar Meherban Shah — AI Engineer and Full-Stack Developer"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080B12] via-[#080B12]/55 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4">
                <p className="font-display text-lg font-semibold text-[#F5F7FA]">
                  {brand.fullName}
                </p>
                <p className="font-mono text-[11px] tracking-wider text-[#9AC0FF] uppercase">
                  AI & Full-Stack Engineer
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-6">
              <div className="space-y-3 text-xs text-[#CBD5E1]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#4D8DFF]" />
                  <span>{brand.location}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                  <span>{brand.languages.join(' · ')}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
                {brand.identities.slice(0, 3).map((identity) => (
                  <span
                    key={identity}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#9AC0FF]"
                  >
                    {identity}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Editorial story card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-8"
          >
            <div className="space-y-5 text-base leading-relaxed text-[#CBD5E1] sm:text-[1.03rem]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'text-lg font-medium text-[#F5F7FA]' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="mb-3 font-mono text-xs tracking-[0.18em] text-[#929BAC] uppercase">
                Core Areas of Research & Engineering
              </p>
              <div className="flex flex-wrap gap-2.5">
                {about.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#4D8DFF]/20 bg-[#4D8DFF]/8 px-3.5 py-1.5 text-xs font-medium text-[#F5F7FA]"
                  >
                    <Sparkles className="h-3 w-3 text-[#4D8DFF]" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated journey timeline */}
        <div className="about-timeline mt-8 grid gap-5 md:grid-cols-3">
          {about.milestones.map((milestone, idx) => {
            const Icon = idx === 0 ? GraduationCap : idx === 1 ? Cpu : Compass;
            return (
              <div
                key={milestone.year}
                className="about-milestone glass-panel glass-panel-hover relative rounded-3xl p-6"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#4D8DFF]">
                    <Icon className="h-4 w-4 text-[#8B5CF6]" />
                    {milestone.year}
                  </span>
                  <span className="font-mono text-[11px] text-[#929BAC]">0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#F5F7FA]">{milestone.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#929BAC]">{milestone.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
