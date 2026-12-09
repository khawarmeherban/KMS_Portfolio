/**
 * Interactive 3D Perspective Certificate Deck with 3D Deck / Grid toggle.
 * Libraries:
 * - react: Active card index, drag/keyboard navigation, 3D mouse-tilt, and ResizeObserver sizing.
 * - lucide-react: Verified badge, calendar, deck/grid toggle, and preview icons.
 * Uses pure CSS 3D transforms (perspective + preserve-3d + rotateY/translateZ) so no extra
 * animation library is needed.
 */
import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  FileCheck2,
  Layers,
  LayoutGrid,
} from 'lucide-react';
import type { CertificationItem } from '../../data/portfolio';

interface CertificateCarousel3DProps {
  certifications: CertificationItem[];
  onPreview: (cert: CertificationItem) => void;
}

function getIssuerMeta(issuer: string): { code: string; accent: 'teal' | 'apricot' } {
  const lower = issuer.toLowerCase();
  if (lower.includes('google')) return { code: 'GO', accent: 'teal' };
  if (lower.includes('cisco')) return { code: 'CS', accent: 'teal' };
  if (lower.includes('navttc')) return { code: 'NV', accent: 'apricot' };
  if (lower.includes('learnobots')) return { code: 'LB', accent: 'apricot' };
  if (lower.includes('michigan')) return { code: 'UM', accent: 'teal' };
  return { code: 'PS', accent: 'apricot' };
}

export function CertificateCarousel3D({
  certifications,
  onPreview,
}: CertificateCarousel3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>('3d');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [stageWidth, setStageWidth] = useState(720);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const reducedMotionRef = useRef<boolean | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageWidth(el.getBoundingClientRect().width || 720);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewMode]);

  useEffect(() => {
    setActiveIndex(0);
    setTilt({ rx: 0, ry: 0 });
  }, [certifications]);

  const count = certifications.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, count - 1));

  const stepPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
    setTilt({ rx: 0, ry: 0 });
  };

  const stepNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
    setTilt({ rx: 0, ry: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (dx > 48) stepPrev();
    else if (dx < -48) stepNext();
  };

  const handleActiveCardMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotionRef.current === null) {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    if (reducedMotionRef.current || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 9, ry: nx * 11 });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepNext();
    }
  };

  const getOffset = (idx: number) => {
    let diff = idx - safeIndex;
    if (count > 2) {
      if (diff > count / 2) diff -= count;
      if (diff < -count / 2) diff += count;
    }
    return diff;
  };

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-[var(--muted)]">
          {viewMode === '3d'
            ? 'Drag, use arrows, or click side certificates to rotate the 3D deck'
            : 'Showing all certificates in grid view'}
        </p>

        <div className="segmented-rail">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            aria-pressed={viewMode === '3d'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
              viewMode === '3d'
                ? 'bg-[var(--teal)] text-[var(--teal-contrast)] shadow-sm'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            3D Deck
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
              viewMode === 'grid'
                ? 'bg-[var(--teal)] text-[var(--teal-contrast)] shadow-sm'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Grid
          </button>
        </div>
      </div>

      {viewMode === '3d' ? (
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          role="region"
          aria-label="3D certificate carousel"
          className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3 pt-6 pb-5 select-none focus:outline-none sm:px-6"
        >
          <div
            ref={stageRef}
            className="relative mx-auto flex min-h-[330px] w-full max-w-4xl items-center justify-center sm:min-h-[350px]"
            style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
          >
            {certifications.map((cert, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              const isPhone = stageWidth < 520;
              const maxVisibleOffset = isPhone ? 1 : 2;
              if (abs > maxVisibleOffset) return null;

              const isCenter = offset === 0;
              const meta = getIssuerMeta(cert.issuer);
              const hasDoc = Boolean(cert.certificateUrl);

              const step1 = isPhone ? Math.min(110, stageWidth * 0.28) : Math.min(235, stageWidth * 0.29);
              const step2 = Math.min(370, stageWidth * 0.44);
              const translateX = offset * (abs === 1 ? step1 : step2);
              const translateZ = isCenter ? 60 : abs === 1 ? -95 : -210;
              const rotateY = isCenter ? tilt.ry : offset * (isPhone ? -24 : -30);
              const rotateX = isCenter ? tilt.rx : 0;
              const scale = isCenter ? 1 : abs === 1 ? (isPhone ? 0.84 : 0.86) : 0.72;
              const opacity = isCenter ? 1 : abs === 1 ? (isPhone ? 0.55 : 0.78) : 0.42;

              return (
                <article
                  key={`${cert.title}-${cert.date}`}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIndex(idx);
                      setTilt({ rx: 0, ry: 0 });
                    }
                  }}
                  onMouseMove={isCenter ? handleActiveCardMove : undefined}
                  onMouseLeave={isCenter ? () => setTilt({ rx: 0, ry: 0 }) : undefined}
                  style={{
                    transform: `translate3d(${translateX.toFixed(1)}px, 0, ${translateZ}px) rotateY(${rotateY.toFixed(1)}deg) rotateX(${rotateX.toFixed(1)}deg) scale(${scale})`,
                    opacity,
                    zIndex: 30 - abs * 10,
                  }}
                  className={`absolute w-[min(86%,350px)] rounded-2xl border bg-[var(--surface-glass-strong)] p-4 shadow-xl transition-[transform,opacity,border-color] duration-300 ease-out sm:w-[370px] sm:p-6 ${
                    isCenter
                      ? 'cursor-default border-[var(--teal)]/60 ring-1 ring-[var(--teal)]/35'
                      : 'cursor-pointer border-[var(--border)] hover:opacity-95'
                  }`}
                >
                  <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[var(--border)]/70" />

                  <div className="relative flex min-h-[240px] flex-col justify-between gap-4 sm:min-h-[255px]">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 bg-[var(--surface)] text-xs font-extrabold tracking-wide ${
                              meta.accent === 'apricot'
                                ? 'border-[var(--apricot)] text-[var(--text)]'
                                : 'border-[var(--teal)] text-[var(--teal)]'
                            }`}
                          >
                            {meta.code}
                          </span>
                          <div>
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--teal)]">
                              <BadgeCheck className="h-3.5 w-3.5 text-[var(--apricot)]" />
                              Verified credential
                            </span>
                            <span className="block text-[11px] font-semibold text-[var(--muted)]">
                              No. {String(idx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                            </span>
                          </div>
                        </div>

                        <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[var(--teal)]">
                          <Calendar className="h-3 w-3" />
                          {cert.date}
                        </span>
                      </div>

                      <h4 className="heading-3d-sm mt-4 line-clamp-3 text-base leading-snug text-[var(--text)] sm:text-lg">
                        {cert.title}
                      </h4>
                      <p className="mt-1.5 text-xs font-semibold text-[var(--muted)]">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
                      {hasDoc ? (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onPreview(cert);
                            }}
                            className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            Preview certificate
                          </button>
                          <a
                            href={cert.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${cert.title} certificate in new tab`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
                          <FileCheck2 className="h-4 w-4 text-[var(--teal)]" />
                          Completed coursework
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Previous certificate"
              className="btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs"
            >
              <ChevronLeft className="h-4 w-4 text-[var(--teal)]" />
              <span className="hidden sm:inline">Previous</span>
            </button>

            <div className="flex items-center justify-center gap-1.5">
              <span className="alpine-chip rounded-full px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--teal)] sm:hidden">
                {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <div className="hidden flex-wrap items-center justify-center gap-1.5 sm:flex">
                {certifications.map((cert, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={`${cert.title}-${idx}`}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setTilt({ rx: 0, ry: 0 });
                      }}
                      aria-label={`View certificate ${idx + 1}: ${cert.title}`}
                      className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                        isActive
                          ? 'w-7 bg-[var(--teal)]'
                          : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--muted)]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={stepNext}
              aria-label="Next certificate"
              className="btn-secondary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4 text-[var(--teal)]" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => {
            const meta = getIssuerMeta(cert.issuer);
            const hasDoc = Boolean(cert.certificateUrl);
            return (
              <article
                key={`${cert.title}-${cert.date}`}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[var(--teal)] hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold ${
                        meta.accent === 'apricot'
                          ? 'border-[var(--apricot)] bg-[var(--surface)] text-[var(--text)]'
                          : 'border-[var(--teal)] bg-[var(--surface)] text-[var(--teal)]'
                      }`}
                    >
                      {meta.code}
                    </span>
                    <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[var(--teal)]">
                      <Calendar className="h-3 w-3" />
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm leading-snug font-extrabold text-[var(--text)]">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs text-[var(--muted)]">{cert.issuer}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  {hasDoc ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onPreview(cert)}
                        className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </button>
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${cert.title} certificate in new tab`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
                      <FileCheck2 className="h-3.5 w-3.5 text-[var(--teal)]" />
                      Completed
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
