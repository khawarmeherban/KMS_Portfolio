import { useEffect, useRef, useState } from 'react';
import type { KarakoramWorld, ThemeMode } from '../three/KarakoramWorld';

interface KarakoramCanvasProps {
  theme: ThemeMode;
  scrollProgress: number;
  highlightedProject: number;
  activeExperience: number;
  projectCount: number;
  experienceCount: number;
}

function hasWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (gl && 'getExtension' in gl) {
      (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
    }
    return Boolean(gl);
  } catch {
    return false;
  }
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

export function KarakoramCanvas({
  theme,
  scrollProgress,
  highlightedProject,
  activeExperience,
  projectCount,
  experienceCount,
}: KarakoramCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const worldRef = useRef<KarakoramWorld | null>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    if (!hasWebGL()) {
      setWebglAvailable(false);
      return;
    }

    let cancelled = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    import('../three/KarakoramWorld')
      .then(({ KarakoramWorld }) => {
        if (cancelled || !canvasRef.current) return;
        const world = new KarakoramWorld({
          canvas: canvasRef.current,
          theme,
          projectCount,
          experienceCount,
          reducedMotion,
        });
        world.setScrollProgress(scrollProgress);
        world.setHighlightedProject(highlightedProject);
        world.setActiveExperience(activeExperience);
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

  useEffect(() => {
    worldRef.current?.setScrollProgress(scrollProgress);
  }, [scrollProgress]);

  useEffect(() => {
    worldRef.current?.setHighlightedProject(highlightedProject);
  }, [highlightedProject]);

  useEffect(() => {
    worldRef.current?.setActiveExperience(activeExperience);
  }, [activeExperience]);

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
}
