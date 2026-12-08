import { useEffect, useMemo, useRef, useState } from 'react';
import { Compass, Pause, Play, RotateCcw } from 'lucide-react';

interface SkillWordSphereProps {
  words: string[];
  highlightedWords?: string[];
  activeLabel?: string;
  onSelectWord?: (word: string) => void;
}

interface SpherePoint {
  word: string;
  x: number;
  y: number;
  z: number;
}

export function SkillWordSphere({
  words,
  highlightedWords = [],
  activeLabel,
  onSelectWord,
}: SkillWordSphereProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rotationRef = useRef({ rx: 0.22, ry: 0.4, vx: 0.0008, vy: 0.0055 });
  const draggingRef = useRef(false);
  const didDragRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const radiusRef = useRef(135);
  const pausedRef = useRef(false);

  const [paused, setPaused] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const highlightSet = useMemo(() => new Set(highlightedWords), [highlightedWords]);
  const highlightSetRef = useRef(highlightSet);
  highlightSetRef.current = highlightSet;

  const selectedWordRef = useRef(selectedWord);
  selectedWordRef.current = selectedWord;

  const points = useMemo<SpherePoint[]>(() => {
    const n = words.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return words.map((word, i) => {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        word,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, [words]);

  const renderPositions = () => {
    const { rx, ry } = rotationRef.current;
    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const radius = radiusRef.current;
    const activeHighlights = highlightSetRef.current;
    const hasHighlight = activeHighlights.size > 0;
    const currentSelected = selectedWordRef.current;

    for (let i = 0; i < points.length; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;

      const p = points[i];
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const depth = (z2 + 1) * 0.5;
      const scale = 0.68 + depth * 0.44;
      const baseOpacity = 0.24 + depth * 0.76;

      const isMatch = activeHighlights.has(p.word);
      const isSelected = currentSelected === p.word;

      let finalOpacity = baseOpacity;
      if (hasHighlight && !isMatch && !isSelected) {
        finalOpacity = baseOpacity * 0.26;
      } else if (isMatch || isSelected) {
        finalOpacity = Math.max(0.82, baseOpacity);
      }

      const sx = x1 * radius;
      const sy = y2 * radius * 0.92;
      const boost = isSelected ? 1.12 : isMatch ? 1.06 : 1;

      el.style.transform = `translate(-50%, -50%) translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${(scale * boost).toFixed(3)})`;
      el.style.opacity = finalOpacity.toFixed(3);
      el.style.zIndex = String(Math.round(depth * 100) + (isMatch || isSelected ? 60 : 0));
    }
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateRadius = () => {
      const { width, height } = stage.getBoundingClientRect();
      const minDim = Math.min(width, height);
      radiusRef.current = Math.max(96, Math.min(156, minDim * 0.39));
      renderPositions();
    };

    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [points]);

  useEffect(() => {
    renderPositions();
  }, [highlightSet, selectedWord, points]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderPositions();
    if (reduced) return;

    let rafId = 0;
    const animate = () => {
      const rot = rotationRef.current;
      if (!draggingRef.current && !pausedRef.current) {
        rot.ry += rot.vy;
        rot.rx += rot.vx;
        rot.vy += (0.0052 - rot.vy) * 0.025;
        rot.vx += (0.0009 - rot.vx) * 0.025;
      } else if (!draggingRef.current && pausedRef.current) {
        rot.vy *= 0.9;
        rot.vx *= 0.9;
        rot.ry += rot.vy;
        rot.rx += rot.vx;
      }
      renderPositions();
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [points]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    draggingRef.current = true;
    didDragRef.current = false;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    e.stopPropagation();
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      didDragRef.current = true;
    }
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    rotationRef.current.ry += dx * 0.0075;
    rotationRef.current.rx -= dy * 0.0075;
    rotationRef.current.vy = dx * 0.0045;
    rotationRef.current.vx = -dy * 0.0045;
    renderPositions();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    draggingRef.current = false;
  };

  const handleReset = () => {
    rotationRef.current = { rx: 0.22, ry: 0.4, vx: 0.0009, vy: 0.0052 };
    setSelectedWord(null);
    setPaused(false);
    renderPositions();
  };

  return (
    <div
      data-no-canvas-drag="true"
      role="region"
      aria-label="Interactive 3D skills sphere"
      className="alpine-panel flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
          <Compass className="h-4 w-4 text-[var(--apricot)]" />
          <span>3D skill sphere</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume auto-spin' : 'Pause auto-spin'}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 text-[11px] font-bold text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>{paused ? 'Spin' : 'Pause'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset sphere orientation"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative flex h-[340px] w-full cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing sm:h-[400px]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute h-[86%] w-[86%] opacity-45"
        >
          <circle
            cx="200"
            cy="200"
            r="175"
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="200" cy="200" r="120" fill="none" stroke="var(--border)" strokeWidth="1" />
          <ellipse
            cx="200"
            cy="200"
            rx="175"
            ry="62"
            fill="none"
            stroke="var(--teal)"
            strokeOpacity="0.32"
            strokeWidth="1"
          />
          <line x1="200" y1="16" x2="200" y2="384" stroke="var(--border)" strokeWidth="0.75" />
          <line x1="16" y1="200" x2="384" y2="200" stroke="var(--border)" strokeWidth="0.75" />
        </svg>

        <div className="relative h-0 w-0">
          {points.map((p, idx) => {
            const isHighlighted = highlightSet.has(p.word);
            const isSelected = selectedWord === p.word;
            return (
              <button
                key={p.word}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (didDragRef.current) return;
                  setSelectedWord((prev) => (prev === p.word ? null : p.word));
                  onSelectWord?.(p.word);
                }}
                className={`absolute inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold whitespace-nowrap transition-colors sm:text-[13px] ${
                  isSelected
                    ? 'border-[var(--apricot)] bg-[var(--apricot)] text-[var(--apricot-ink)] shadow-sm'
                    : isHighlighted
                      ? 'border-[var(--teal)] bg-[var(--teal)] text-[var(--teal-contrast)] shadow-sm'
                      : 'border-[var(--border)] bg-[var(--surface-glass-strong)] text-[var(--text)] hover:border-[var(--teal)]'
                }`}
              >
                {(isHighlighted || isSelected) && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSelected ? 'bg-[var(--apricot-ink)]' : 'bg-[var(--apricot)]'
                    }`}
                  />
                )}
                {p.word}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs">
        <span className="truncate font-semibold text-[var(--text)]">
          {selectedWord
            ? `Selected: ${selectedWord}`
            : activeLabel
              ? `Highlighting: ${activeLabel}`
              : 'Drag to spin · Click any skill'}
        </span>
        <span className="shrink-0 font-bold text-[var(--teal)]">{words.length} skills</span>
      </div>
    </div>
  );
}
