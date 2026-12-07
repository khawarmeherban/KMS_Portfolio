import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = PORTFOLIO_CONFIG.navigation.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: [0.1, 0.3, 0.5] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#080B12]/80 py-3 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Khawar Meherban Shah — Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#4D8DFF]/35 bg-[#101827] font-display text-xs font-bold tracking-widest text-gradient-brand transition-colors group-hover:border-[#4D8DFF]/70">
            {PORTFOLIO_CONFIG.brand.monogram}
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-[#F5F7FA] sm:inline-block">
            Khawar Meherban Shah
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PORTFOLIO_CONFIG.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-[#F5F7FA]' : 'text-[#929BAC] hover:text-[#F5F7FA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#4D8DFF]/30 bg-[#4D8DFF]/12"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PORTFOLIO_CONFIG.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#101827]/70 px-4 py-2 text-xs font-medium text-[#F5F7FA] transition-all hover:border-[#4D8DFF]/50 hover:bg-[#101827]"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-[#4D8DFF]" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101827]/80 text-[#F5F7FA] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-b border-white/10 bg-[#080B12]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {PORTFOLIO_CONFIG.navigation.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#4D8DFF]/30 bg-[#4D8DFF]/10 text-[#F5F7FA]'
                        : 'text-[#929BAC] hover:bg-white/5 hover:text-[#F5F7FA]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="mt-2 flex items-center gap-3 border-t border-white/10 pt-3">
                <a
                  href={PORTFOLIO_CONFIG.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl border border-white/10 bg-[#101827] py-2.5 text-center text-xs font-medium text-[#F5F7FA]"
                >
                  GitHub
                </a>
                <a
                  href={PORTFOLIO_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl border border-[#4D8DFF]/30 bg-[#4D8DFF]/15 py-2.5 text-center text-xs font-medium text-[#F5F7FA]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-[#4D8DFF] via-[#8B5CF6] to-[#38BDF8] opacity-85"
      />
    </header>
  );
}
