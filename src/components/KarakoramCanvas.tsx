/**
 * React wrapper for the fixed full-screen 3D Karakoram canvas.
 * - Dynamically imports ../three/KarakoramWorld so Three.js is lazy-loaded off the critical path.
 * - Exposes an imperative ref handle (setScrollProgress, setHighlightedProject, setActiveExperience)
 *   so scroll & hover updates reach the 3D engine with zero React re-renders.
 * - Renders a clean SVG alpine ridge fallback if WebGL initialization fails.
 */
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { KarakoramWorld, ThemeMode } from '../three/KarakoramWorld';

export interface KarakoramCanvasHandle {
  setScrollProgress: (progress: number) => void;
  setHighlightedProject: (idx: number) => void;
  setActiveExperience: (idx: number) => void;
}

interface KarakoramCanvasProps {
  theme: ThemeMode;
  projectCount: number;
  experienceCount: number;
}

function KarakoramFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full opacity-55"
      >
        <path
          d="M0 780 L240 520 L460 640 L740 240 L980 540 L1210 380 L1440 620 L1440 900 L0 900 Z"
          fill="var(--surface)"
          stroke="var(--teal)"
          strokeWidth="2"
        />
        <path
          d="M0 840 L310 610 L560 710 L820 390 L1080 650 L1440 520 L1440 900 L0 900 Z"
          fill="var(--border)"
          fillOpacity="0.45"
          stroke="var(--teal)"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export const KarakoramCanvas = forwardRef<KarakoramCanvasHandle, KarakoramCanvasProps>(
  function KarakoramCanvas({ theme, projectCount, experienceCount }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const worldRef = useRef<KarakoramWorld | null>(null);
    const [webglAvailable, setWebglAvailable] = useState(true);

    // Keep latest imperative values in refs so dynamic import applies fresh state on mount
    const themeRef = useRef<ThemeMode>(theme);
    const scrollProgressRef = useRef<number>(0);
    const highlightedProjectRef = useRef<number>(-1);
    const activeExperienceRef = useRef<number>(0);

    themeRef.current = theme;

    useImperativeHandle(
      ref,
      () => ({
        setScrollProgress(progress: number) {
          scrollProgressRef.current = progress;
          worldRef.current?.setScrollProgress(progress);
        },
        setHighlightedProject(idx: number) {
          highlightedProjectRef.current = idx;
          worldRef.current?.setHighlightedProject(idx);
        },
        setActiveExperience(idx: number) {
          activeExperienceRef.current = idx;
          worldRef.current?.setActiveExperience(idx);
        },
      }),
      [],
    );

    useEffect(() => {
      let cancelled = false;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      import('../three/KarakoramWorld')
        .then(({ KarakoramWorld }) => {
          if (cancelled || !canvasRef.current) return;
          const world = new KarakoramWorld({
            canvas: canvasRef.current,
            theme: themeRef.current,
            projectCount,
            experienceCount,
            reducedMotion,
          });
          world.setScrollProgress(scrollProgressRef.current);
          world.setHighlightedProject(highlightedProjectRef.current);
          world.setActiveExperience(activeExperienceRef.current);
          worldRef.current = world;
        })
        .catch(() => {
          if (!cancelled) setWebglAvailable(false);
        });

      return () => {
        cancelled = true;
        worldRef.current?.dispose();
        worldRef.current = null;
      };
    }, [projectCount, experienceCount]);

    useEffect(() => {
      worldRef.current?.setTheme(theme);
    }, [theme]);

    if (!webglAvailable) {
      return <KarakoramFallback />;
    }

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full touch-pan-y select-none"
      />
    );
  },
);
