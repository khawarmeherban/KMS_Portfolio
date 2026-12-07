import { useEffect, useState } from 'react';

export interface PerformanceProfile {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  isLowPower: boolean;
  dpr: [number, number];
}

function checkWebGLSupport(): boolean {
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

export function usePerformanceProfile(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>(() => {
    if (typeof window === 'undefined') {
      return {
        webglSupported: false,
        prefersReducedMotion: false,
        isMobile: false,
        isLowPower: false,
        dpr: [1, 1.5],
      };
    }

    const webglSupported = checkWebGLSupport();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 4;
    const isLowPower = isMobile || cores <= 4;

    return {
      webglSupported,
      prefersReducedMotion,
      isMobile,
      isLowPower,
      dpr: isLowPower ? [1, 1.25] : [1, 1.75],
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const prefersReducedMotion = motionQuery.matches;
      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency || 4;
      const isLowPower = isMobile || cores <= 4;
      setProfile((prev) => {
        if (
          prev.prefersReducedMotion === prefersReducedMotion &&
          prev.isMobile === isMobile &&
          prev.isLowPower === isLowPower
        ) {
          return prev;
        }
        return {
          ...prev,
          prefersReducedMotion,
          isMobile,
          isLowPower,
          dpr: isLowPower ? [1, 1.25] : [1, 1.75],
        };
      });
    };

    motionQuery.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      motionQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return profile;
}
