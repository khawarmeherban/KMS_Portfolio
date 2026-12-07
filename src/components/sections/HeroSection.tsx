import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';

const HeroBrainScene = lazy(() => import('../three/HeroBrainScene'));

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroSection() {
  const [resumeNotice, setResumeNotice] = useState(false);
  const noticeTimerRef = useRef<number | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { brand, links } = PORTFOLIO_CONFIG;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const canvasY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const handleResumeClick = () => {
    if (!links.resumeUrl) {
      setResumeNotice(true);
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
      noticeTimerRef.current = window.setTimeout(() => setResumeNotice(false), 5000);
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Ambient architectural background */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-80" />
      <motion.div
        style={{ y: orbY }}
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#4D8DFF]/12 blur-[140px]"
      />
      <motion.div
        style={{ y: canvasY }}
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-[#8B5CF6]/12 blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="z-10 lg:col-span-7"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#4D8DFF]/25 bg-[#101827]/80 px-4 py-1.5 text-xs font-medium text-[#9AC0FF] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#4D8DFF]" />
            <span>{brand.primaryTagline}</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-bold tracking-tight text-[#F5F7FA] uppercase sm:text-6xl lg:text-[4.15rem] lg:leading-[1.04]"
          >
            <span className="block text-gradient-brand">Khawar Meherban</span>
            <span className="block text-[#F5F7FA]">Shah</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 font-mono text-xs tracking-[0.14em] text-[#4D8DFF] uppercase sm:text-sm"
          >
            {brand.headlineRoles}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#929BAC] sm:text-lg"
          >
            “{brand.heroStatement}”
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#4D8DFF] to-[#6D6BFF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_35px_-10px_rgba(77,141,255,0.65)] transition-all hover:shadow-[0_16px_45px_-8px_rgba(77,141,255,0.8)]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            {links.resumeUrl ? (
              <MagneticButton
                as="a"
                href={links.resumeUrl}
                download
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101827]/75 px-7 py-3.5 text-sm font-medium text-[#F5F7FA] backdrop-blur-md transition-colors hover:border-[#4D8DFF]/50 hover:bg-[#101827]"
              >
                <Download className="h-4 w-4 text-[#4D8DFF]" />
                Download Resume
              </MagneticButton>
            ) : (
              <MagneticButton
                as="button"
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101827]/75 px-7 py-3.5 text-sm font-medium text-[#F5F7FA] backdrop-blur-md transition-colors hover:border-[#4D8DFF]/50 hover:bg-[#101827]"
              >
                <Download className="h-4 w-4 text-[#4D8DFF]" />
                Download Resume
              </MagneticButton>
            )}
          </motion.div>

          {resumeNotice && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 max-w-md rounded-xl border border-[#4D8DFF]/30 bg-[#101827]/90 px-4 py-2.5 text-xs text-[#9AC0FF]"
            >
              My latest resume is available on request — feel free to reach out via the{' '}
              <a href="#contact" className="underline decoration-[#4D8DFF] underline-offset-2 hover:text-white">
                Contact section
              </a>{' '}
              below and I&apos;ll share it promptly.
            </motion.p>
          )}

          {/* Social links */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101827]/60 px-4 py-2 text-xs font-medium text-[#929BAC] transition-all hover:border-[#4D8DFF]/40 hover:text-[#F5F7FA]"
            >
              <Github className="h-4 w-4 text-[#4D8DFF]" />
              GitHub
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101827]/60 px-4 py-2 text-xs font-medium text-[#929BAC] transition-all hover:border-[#4D8DFF]/40 hover:text-[#F5F7FA]"
            >
              <Linkedin className="h-4 w-4 text-[#4D8DFF]" />
              LinkedIn
            </a>
            <a
              href={`mailto:${links.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101827]/60 px-4 py-2 text-xs font-medium text-[#929BAC] transition-all hover:border-[#4D8DFF]/40 hover:text-[#F5F7FA]"
            >
              <Mail className="h-4 w-4 text-[#8B5CF6]" />
              Email
            </a>
          </motion.div>
        </motion.div>

        {/* Right 3D interactive canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: canvasY, scale: canvasScale }}
          className="relative h-[360px] w-full sm:h-[460px] lg:col-span-5 lg:h-[560px]"
        >
          <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#4D8DFF]/15 via-transparent to-[#8B5CF6]/15 blur-3xl" />
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <div className="h-56 w-56 rounded-full border border-[#4D8DFF]/25 bg-[#101827]/50 animate-pulse" />
              </div>
            }
          >
            <HeroBrainScene />
          </Suspense>

          {/* Subtle floating studio caption */}
          <div className="pointer-events-none absolute right-2 bottom-2 hidden rounded-2xl border border-white/[0.08] bg-[#101827]/75 px-4 py-2.5 backdrop-blur-md sm:block">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#929BAC] uppercase">
              Interactive Neural Core
            </p>
            <p className="mt-0.5 text-xs text-[#F5F7FA]">{brand.secondaryTagline}</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-mono tracking-[0.22em] text-[#929BAC] uppercase transition-colors hover:text-[#F5F7FA] sm:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#4D8DFF]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
