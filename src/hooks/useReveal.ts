/**
 * Reliable IntersectionObserver scroll-reveal hook.
 * Uses threshold: 0 with generous vertical rootMargin so tall multi-screen sections
 * (like Projects, Skills, and About) always trigger immediately upon approaching the
 * viewport and can never remain stuck invisible.
 */
import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export function useReveal<T extends HTMLElement = HTMLDivElement>(): {
  ref: RefObject<T | null>;
  visible: boolean;
} {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    // Immediate viewport check in case the section is already partially on screen
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 80)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return { ref, visible };
}
