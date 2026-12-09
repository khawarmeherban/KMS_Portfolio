/**
 * Zero-rerender 3D perspective tilt + specular pointer sheen hook.
 * Mutates CSS custom properties directly on the DOM element inside a single rAF
 * so hovering cards never triggers React reconciliation.
 */
import { useCallback, useEffect, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent, RefObject } from 'react';

interface UseTilt3DOptions {
  /** Maximum tilt angle in degrees (default: 7). */
  maxTilt?: number;
  /** CSS perspective distance in px (default: 1000). */
  perspective?: number;
  /** Subtle hover lift scale (default: 1.012). */
  scale?: number;
  /** Disable tilt when card is inactive/non-interactive. */
  disabled?: boolean;
}

interface UseTilt3DResult<T extends HTMLElement> {
  ref: RefObject<T | null>;
  onMouseMove: (e: ReactMouseEvent<T>) => void;
  onMouseLeave: () => void;
}

export function useTilt3D<T extends HTMLElement = HTMLDivElement>(
  options: UseTilt3DOptions = {},
): UseTilt3DResult<T> {
  const { maxTilt = 7, perspective = 1000, scale = 1.012, disabled = false } = options;
  const ref = useRef<T | null>(null);
  const rafRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onMouseMove = useCallback(
    (e: ReactMouseEvent<T>) => {
      if (disabled || reducedMotionRef.current) return;
      const el = ref.current;
      if (!el) return;

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
        const rx = (0.5 - py) * (maxTilt * 2);
        const ry = (px - 0.5) * (maxTilt * 2);

        el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
        el.style.setProperty('--tilt-perspective', `${perspective}px`);
        el.style.setProperty('--tilt-scale', String(scale));
        el.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
        el.style.setProperty('--sheen-opacity', '1');
        el.style.transform = `perspective(${perspective}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
      });
    },
    [disabled, maxTilt, perspective, scale],
  );

  const onMouseLeave = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--sheen-opacity', '0');
    el.style.transform = '';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
