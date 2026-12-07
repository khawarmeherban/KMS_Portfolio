import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion || window.innerWidth < 1024) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHovered = false;
    let isVisible = false;
    let rafId = 0;

    const applyRingStyle = () => {
      const ring = ringRef.current;
      if (!ring) return;
      const half = isHovered ? 21 : 14;
      ring.style.transform = `translate3d(${currentX - half}px, ${currentY - half}px, 0)`;
    };

    const animate = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.16;
      currentY += dy * 0.16;
      applyRingStyle();

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId = requestAnimationFrame(animate);
      } else {
        currentX = targetX;
        currentY = targetY;
        applyRingStyle();
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        currentX = targetX;
        currentY = targetY;
        if (ringRef.current) ringRef.current.style.opacity = '1';
        if (dotRef.current) dotRef.current.style.opacity = '1';
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const nextHovered = Boolean(
        target?.closest('a, button, [data-cursor="magnetic"], input, textarea')
      );

      if (nextHovered !== isHovered) {
        isHovered = nextHovered;
        const ring = ringRef.current;
        if (ring) {
          ring.style.width = isHovered ? '42px' : '28px';
          ring.style.height = isHovered ? '42px' : '28px';
          ring.style.borderColor = isHovered
            ? 'rgba(77, 141, 255, 0.75)'
            : 'rgba(245, 247, 250, 0.28)';
          ring.style.backgroundColor = isHovered ? 'rgba(77, 141, 255, 0.08)' : 'transparent';
        }
      }

      startLoop();
    };

    const onLeave = () => {
      isVisible = false;
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (dotRef.current) dotRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden lg:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200 will-change-transform"
        style={{
          width: 28,
          height: 28,
          opacity: 0,
          borderColor: 'rgba(245, 247, 250, 0.28)',
          backgroundColor: 'transparent',
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#4D8DFF] transition-opacity duration-200 will-change-transform"
        style={{
          opacity: 0,
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
    </div>
  );
}
