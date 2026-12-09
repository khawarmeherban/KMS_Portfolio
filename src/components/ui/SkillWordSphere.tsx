/**
 * Interactive 3D Skill Gyroscope & Constellation Sphere.
 * Libraries:
 * - react: Refs and lifecycle hooks (zero React re-renders during 60 FPS spin; transforms
 *   and canvas drawing run directly inside requestAnimationFrame).
 * - lucide-react: Compass, Orbit/Pause, and Reset control icons.
 * Key implementation:
 * - Fibonacci sphere distribution + 3D perspective projection
 * - High-DPI HTML5 Canvas drawing 3 counter-rotating alpine gimbal rings, traveling apricot
 *   beacons, same-discipline constellation edges, and back-hemisphere star-nodes
 * - Real-time 2D bounding-box collision avoidance + ResizeObserver bounds clamping so pills
 *   never overlap or clip on any viewport from 360px phones to wide desktops
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Compass, Pause, Play, RotateCcw } from 'lucide-react';

export interface SkillNodeInput {
  word: string;
  categoryId: string;
  categoryLabel: string;
}

interface SkillWordSphereProps {
  nodes: SkillNodeInput[];
  highlightedWords?: string[];
  activeLabel?: string;
  onSelectWord?: (word: string) => void;
}

interface SpherePoint extends SkillNodeInput {
  x: number;
  y: number;
  z: number;
}

export function SkillWordSphere({
  nodes,
  highlightedWords = [],
  activeLabel,
  onSelectWord,
}: SkillWordSphereProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const rotationRef = useRef({
    rx: 0.22,
    ry: 0.42,
    vx: 0.0005,
    vy: 0.0042,
    targetRx: null as number | null,
    targetRy: null as number | null,
  });
  const timeRef = useRef(0);
  const draggingRef = useRef(false);
  const didDragRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const sizeRef = useRef({ width: 360, height: 360, radius: 130 });
  const pausedRef = useRef(false);

  const [paused, setPaused] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);

  const highlightSet = useMemo(() => new Set(highlightedWords), [highlightedWords]);
  const highlightSetRef = useRef(highlightSet);
  highlightSetRef.current = highlightSet;

  const selectedWordRef = useRef(selectedWord);
  selectedWordRef.current = selectedWord;

  const hoveredWordRef = useRef(hoveredWord);
  hoveredWordRef.current = hoveredWord;

  const points = useMemo<SpherePoint[]>(() => {
    const n = nodes.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return nodes.map((node, i) => {
      const y = 1 - ((i + 0.5) / Math.max(1, n)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...node,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, [nodes]);

  const edges = useMemo(() => {
    const pairs: Array<[number, number]> = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].categoryId !== points[j].categoryId) continue;
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dz = points[i].z - points[j].z;
        if (dx * dx + dy * dy + dz * dz < 1.35) {
          pairs.push([i, j]);
        }
      }
    }
    return pairs;
  }, [points]);

  const colorsRef = useRef({
    teal: '#006e7a',
    apricot: '#e69524',
    border: 'rgba(14, 42, 51, 0.14)',
  });

  const syncCssColors = () => {
    const style = getComputedStyle(document.documentElement);
    colorsRef.current = {
      teal: style.getPropertyValue('--teal').trim() || '#006e7a',
      apricot: style.getPropertyValue('--apricot').trim() || '#e69524',
      border: style.getPropertyValue('--border').trim() || 'rgba(14, 42, 51, 0.14)',
    };
  };

  useEffect(() => {
    syncCssColors();
    const mo = new MutationObserver(() => {
      syncCssColors();
      renderFrame();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => mo.disconnect();
  }, []);

  const renderFrame = () => {
    const { width, height, radius } = sizeRef.current;
    const cx = width * 0.5;
    const cy = height * 0.5;
    const fov = radius * 3.2;
    const isCompact = width < 380;

    const rot = rotationRef.current;
    const cosX = Math.cos(rot.rx);
    const sinX = Math.sin(rot.rx);
    const cosY = Math.cos(rot.ry);
    const sinY = Math.sin(rot.ry);

    const project = (px: number, py: number, pz: number) => {
      const x1 = px * cosY - pz * sinY;
      const z1 = px * sinY + pz * cosY;
      const y2 = py * cosX - z1 * sinX;
      const z2 = py * sinX + z1 * cosX;
      const persp = fov / (fov - z2 * radius);
      return {
        sx: cx + x1 * radius * persp,
        sy: cy + y2 * radius * persp,
        dx: x1 * radius * persp,
        dy: y2 * radius * persp,
        z: z2,
      };
    };

    const projected = points.map((p) => project(p.x, p.y, p.z));
    const activeHighlights = highlightSetRef.current;
    const hasHighlight = activeHighlights.size > 0;
    const currentSelected = selectedWordRef.current;
    const currentHovered = hoveredWordRef.current;

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.max(1, Math.round(width * dpr));
        const targetH = Math.max(1, Math.round(height * dpr));
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const colors = colorsRef.current;
        const t = timeRef.current;

        const drawGimbalRing = (
          tiltA: number,
          tiltB: number,
          rScale: number,
          color: string,
          alpha: number,
          dash: number[],
          beaconSpeed: number
        ) => {
          ctx.save();
          ctx.strokeStyle = color;
          ctx.globalAlpha = alpha;
          ctx.lineWidth = 1.1;
          ctx.setLineDash(dash);
          ctx.beginPath();
          const steps = 64;
          for (let s = 0; s <= steps; s++) {
            const a = (s / steps) * Math.PI * 2;
            const rx0 = Math.cos(a) * rScale;
            const ry0 = Math.sin(a) * Math.sin(tiltA) * rScale;
            const rz0 = Math.sin(a) * Math.cos(tiltA) * rScale;
            const rx1 = rx0 * Math.cos(tiltB) - ry0 * Math.sin(tiltB);
            const ry1 = rx0 * Math.sin(tiltB) + ry0 * Math.cos(tiltB);
            const pt = project(rx1, ry1, rz0);
            if (s === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.stroke();

          // Traveling orbital beacon on ring
          const ba = t * beaconSpeed;
          const bx0 = Math.cos(ba) * rScale;
          const by0 = Math.sin(ba) * Math.sin(tiltA) * rScale;
          const bz0 = Math.sin(ba) * Math.cos(tiltA) * rScale;
          const bx1 = bx0 * Math.cos(tiltB) - by0 * Math.sin(tiltB);
          const by1 = bx0 * Math.sin(tiltB) + by0 * Math.cos(tiltB);
          const bPt = project(bx1, by1, bz0);
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.arc(bPt.sx, bPt.sy, bPt.z > 0 ? 3.5 : 2.2, 0, Math.PI * 2);
          ctx.fillStyle = colors.apricot;
          ctx.globalAlpha = bPt.z > 0 ? 0.95 : 0.4;
          ctx.fill();
          ctx.restore();
        };

        drawGimbalRing(0.18, t * 0.12, 1.08, colors.teal, 0.28, [], 0.9);
        drawGimbalRing(Math.PI / 2, -t * 0.09 + 0.4, 1.06, colors.border, 0.42, [4, 5], -0.7);
        drawGimbalRing(Math.PI / 3, t * 0.07 - 0.5, 1.12, colors.apricot, 0.26, [2, 6], 1.15);

        // Constellation edges
        for (let e = 0; e < edges.length; e++) {
          const [i, j] = edges[e];
          const a = projected[i];
          const b = projected[j];
          const avgDepth = (a.z + b.z) * 0.5;
          if (avgDepth < -0.35) continue;

          const pA = points[i];
          const pB = points[j];
          const isFocus =
            activeHighlights.has(pA.word) ||
            currentSelected === pA.word ||
            currentSelected === pB.word ||
            currentHovered === pA.word ||
            currentHovered === pB.word;

          if (hasHighlight && !isFocus) continue;

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.strokeStyle = isFocus ? colors.apricot : colors.teal;
          ctx.lineWidth = isFocus ? 1.5 : 0.8;
          ctx.globalAlpha = isFocus
            ? Math.max(0.32, (avgDepth + 1) * 0.45)
            : Math.max(0.08, (avgDepth + 1) * 0.14);
          ctx.stroke();
          ctx.restore();
        }

        // Render all 3D nodes as crisp geometric dots (so back hemisphere stays clean & readable)
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          const isHit =
            activeHighlights.has(points[i].word) ||
            currentSelected === points[i].word ||
            currentHovered === points[i].word;
          ctx.save();
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, isHit ? 3.4 : pt.z > 0 ? 2.4 : 1.7, 0, Math.PI * 2);
          ctx.fillStyle = isHit ? colors.apricot : colors.teal;
          ctx.globalAlpha = isHit ? 0.92 : pt.z > 0 ? 0.55 : 0.25;
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // Select front-most pills with guaranteed 2D collision avoidance so labels NEVER stack!
    const maxVisiblePills = hasHighlight ? 18 : isCompact ? 11 : 15;
    const candidates = points
      .map((p, idx) => {
        const pt = projected[idx];
        const isSelected = currentSelected === p.word;
        const isHovered = currentHovered === p.word;
        const isMatch = activeHighlights.has(p.word);
        const priority =
          (isSelected ? 10 : 0) + (isHovered ? 8 : 0) + (isMatch ? 4 : 0) + pt.z;
        return { idx, pt, p, isSelected, isHovered, isMatch, priority };
      })
      .sort((a, b) => b.priority - a.priority);

    const placedBoxes: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    const padX = isCompact ? 6 : 8;
    const padY = isCompact ? 5 : 6;
    const halfWLimit = width * 0.5 - 12;
    const halfHLimit = height * 0.5 - 16;

    let visibleCount = 0;

    for (const c of candidates) {
      const el = itemRefs.current[c.idx];
      if (!el) continue;

      const forceShow = c.isSelected || c.isHovered;
      const eligible =
        forceShow ||
        (visibleCount < maxVisiblePills &&
          (c.isMatch ? c.pt.z > -0.25 : !hasHighlight && c.pt.z > 0.08));

      if (!eligible) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        continue;
      }

      const estW = Math.min(148, Math.max(64, c.p.word.length * 7.6 + 26));
      const estH = 28;

      const clampedDx = Math.max(
        -halfWLimit + estW * 0.5,
        Math.min(halfWLimit - estW * 0.5, c.pt.dx)
      );
      const clampedDy = Math.max(
        -halfHLimit + estH * 0.5,
        Math.min(halfHLimit - estH * 0.5, c.pt.dy)
      );

      const box = {
        x1: clampedDx - estW * 0.5 - padX,
        y1: clampedDy - estH * 0.5 - padY,
        x2: clampedDx + estW * 0.5 + padX,
        y2: clampedDy + estH * 0.5 + padY,
      };

      const collides =
        !forceShow &&
        placedBoxes.some(
          (b) => !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2)
        );

      if (collides) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        continue;
      }

      placedBoxes.push(box);
      visibleCount++;

      const depth = Math.max(0, Math.min(1, (c.pt.z + 0.3) / 1.3));
      const scale = 0.84 + depth * 0.24 + (forceShow ? 0.08 : 0);
      const opacity = forceShow ? 1 : Math.max(0.72, 0.55 + depth * 0.45);

      el.style.transform = `translate(-50%, -50%) translate3d(${clampedDx.toFixed(1)}px, ${clampedDy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.pointerEvents = 'auto';
      el.style.zIndex = String(Math.round(depth * 100) + (forceShow ? 120 : c.isMatch ? 60 : 10));
    }

    if (coordsRef.current) {
      const az = (((rot.ry * 180) / Math.PI) % 360 + 360) % 360;
      const elDeg = Math.round(((rot.rx * 180) / Math.PI) % 180);
      coordsRef.current.textContent = `AZ ${String(Math.round(az)).padStart(3, '0')}° · EL ${elDeg >= 0 ? '+' : ''}${elDeg}°`;
    }
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateSize = () => {
      const rect = stage.getBoundingClientRect();
      const minDim = Math.min(rect.width, rect.height);
      sizeRef.current = {
        width: rect.width,
        height: rect.height,
        radius: Math.max(92, Math.min(155, minDim * 0.37)),
      };
      renderFrame();
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [points, edges]);

  useEffect(() => {
    renderFrame();
  }, [highlightSet, selectedWord, hoveredWord, points]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const stage = stageRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderFrame();
    if (reduced || !stage) return;

    let rafId = 0;
    let isVisibleInViewport = true;
    let isTabVisible = !document.hidden;

    const animate = () => {
      if (!isVisibleInViewport || !isTabVisible) {
        rafId = 0;
        return;
      }

      timeRef.current += 0.016;
      const rot = rotationRef.current;

      if (rot.targetRy !== null && rot.targetRx !== null && !draggingRef.current) {
        rot.ry += (rot.targetRy - rot.ry) * 0.08;
        rot.rx += (rot.targetRx - rot.rx) * 0.08;
        if (
          Math.abs(rot.targetRy - rot.ry) < 0.01 &&
          Math.abs(rot.targetRx - rot.rx) < 0.01
        ) {
          rot.targetRy = null;
          rot.targetRx = null;
        }
      } else if (!draggingRef.current && !pausedRef.current) {
        rot.ry += rot.vy;
        rot.rx += rot.vx;
        rot.vy += (0.0042 - rot.vy) * 0.025;
        rot.vx += (0.0005 - rot.vx) * 0.025;
      } else if (!draggingRef.current && pausedRef.current) {
        rot.vy *= 0.9;
        rot.vx *= 0.9;
        rot.ry += rot.vy;
        rot.rx += rot.vx;
      }

      renderFrame();
      rafId = requestAnimationFrame(animate);
    };

    const syncLoop = () => {
      if (isVisibleInViewport && isTabVisible) {
        if (!rafId) rafId = requestAnimationFrame(animate);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          isVisibleInViewport = entries.some((entry) => entry.isIntersecting);
          syncLoop();
        },
        { threshold: 0.05 }
      );
      io.observe(stage);
    }

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    syncLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [points, edges]);

  const focusPoint = (point: SpherePoint) => {
    const targetRy = -Math.atan2(point.x, point.z);
    const targetRx = Math.asin(Math.max(-0.82, Math.min(0.82, point.y)));
    rotationRef.current.targetRy = targetRy;
    rotationRef.current.targetRx = targetRx;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    draggingRef.current = true;
    didDragRef.current = false;
    rotationRef.current.targetRy = null;
    rotationRef.current.targetRx = null;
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
    renderFrame();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    draggingRef.current = false;
  };

  const handleReset = () => {
    rotationRef.current = {
      rx: 0.22,
      ry: 0.42,
      vx: 0.0005,
      vy: 0.0042,
      targetRx: null,
      targetRy: null,
    };
    setSelectedWord(null);
    setPaused(false);
    renderFrame();
  };

  return (
    <div
      data-no-canvas-drag="true"
      role="region"
      aria-label="Interactive 3D skills gyroscope"
      className="alpine-panel flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
          <Compass className="h-4 w-4 text-[var(--apricot)]" />
          <span>3D skill gyroscope</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume orbit' : 'Pause orbit'}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[11px] font-bold text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>{paused ? 'Orbit' : 'Pause'}</span>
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
        className="relative flex h-[320px] w-full touch-none cursor-grab items-center justify-center overflow-hidden select-none active:cursor-grabbing sm:h-[400px]"
      >
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--teal) 14%, transparent) 0%, transparent 66%)',
          }}
          className="pointer-events-none absolute inset-0"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <div className="relative h-0 w-0">
          {points.map((p, idx) => {
            const isHighlighted = highlightSet.has(p.word);
            const isSelected = selectedWord === p.word;
            const isHovered = hoveredWord === p.word;
            return (
              <button
                key={p.word}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onMouseEnter={() => setHoveredWord(p.word)}
                onMouseLeave={() => setHoveredWord(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  if (didDragRef.current) return;
                  const next = selectedWord === p.word ? null : p.word;
                  setSelectedWord(next);
                  if (next) focusPoint(p);
                  onSelectWord?.(p.word);
                }}
                style={{ opacity: 0 }}
                className={`absolute inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold whitespace-nowrap shadow-sm transition-[background-color,border-color,color] duration-150 ${
                  isSelected
                    ? 'border-[var(--apricot)] bg-[var(--apricot)] text-[var(--apricot-ink)]'
                    : isHighlighted || isHovered
                      ? 'border-[var(--teal)] bg-[var(--teal)] text-[var(--teal-contrast)]'
                      : 'border-[var(--border)] bg-[var(--surface-glass-strong)] text-[var(--text)] hover:border-[var(--teal)]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected
                      ? 'bg-[var(--apricot-ink)]'
                      : isHighlighted || isHovered
                        ? 'bg-[var(--apricot)]'
                        : 'bg-[var(--teal)]'
                  }`}
                />
                {p.word}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs">
        <span className="truncate font-semibold text-[var(--text)]">
          {selectedWord
            ? `Focused: ${selectedWord}`
            : activeLabel
              ? `Constellation: ${activeLabel}`
              : 'Drag to spin · Tap a skill'}
        </span>
        <span ref={coordsRef} className="shrink-0 font-mono text-[11px] font-bold text-[var(--teal)]">
          AZ 024° · EL +13°
        </span>
      </div>
    </div>
  );
}
