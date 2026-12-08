import { useCallback, useEffect, useState } from 'react';
import { KarakoramCanvas } from './components/KarakoramCanvas';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { PORTFOLIO_CONFIG } from './data/portfolio';
import type { ThemeMode } from './three/KarakoramWorld';

const SECTION_IDS = ['hero', 'projects', 'experience', 'skills', 'about', 'contact'] as const;

function getInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'day';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'night' || attr === 'day') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [highlightedProject, setHighlightedProject] = useState<number>(-1);
  const [activeExperience, setActiveExperience] = useState<number>(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('kms-theme', theme);
    } catch {
      // ignore storage restrictions
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'night' ? '#07181e' : '#eef4f5');
    }
  }, [theme]);

  const computeScrollState = useCallback(() => {
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 1;
    const probeY = scrollY + vh * 0.35;

    const tops = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      return el ? el.offsetTop : 0;
    });

    let progress = 0;
    let activeIdx = 0;

    for (let i = 0; i < tops.length - 1; i++) {
      const start = tops[i];
      const end = tops[i + 1];
      if (probeY >= start && probeY <= end) {
        const span = Math.max(1, end - start);
        progress = i + (probeY - start) / span;
        activeIdx = probeY - start > span * 0.65 ? i + 1 : i;
        break;
      }
      if (probeY > end) {
        progress = i + 1;
        activeIdx = i + 1;
      }
    }

    setScrollProgress(Math.max(0, Math.min(SECTION_IDS.length - 1, progress)));
    setActiveSection(SECTION_IDS[activeIdx]);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        computeScrollState();
      });
    };

    computeScrollState();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [computeScrollState]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
  }, []);

  return (
    <div className="relative min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--teal)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[var(--teal-contrast)]"
      >
        Skip to main content
      </a>

      <KarakoramCanvas
        theme={theme}
        scrollProgress={scrollProgress}
        highlightedProject={highlightedProject}
        activeExperience={activeExperience}
        projectCount={PORTFOLIO_CONFIG.projects.length}
        experienceCount={PORTFOLIO_CONFIG.experiences.length}
      />

      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ProjectsSection onHoverProject={setHighlightedProject} />
        <ExperienceSection onActiveExperience={setActiveExperience} />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
