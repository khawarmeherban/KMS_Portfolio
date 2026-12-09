/**
 * Responsive Credential Viewer Modal for certificates (PDF) and awards (PDF/Image).
 * Libraries:
 * - react: Keyboard navigation (Esc, ArrowLeft, ArrowRight), image zoom state, and body scroll lock.
 * - lucide-react: Prev/Next, Zoom, Download, and Close icons.
 * Renders as a full-height sheet on mobile (92dvh) with a native PDF fallback bar, and as a
 * centered architectural lightbox on desktop.
 */
import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { isPdfUrl, sanitizeCredentialUrl } from '../../utils/url';

export interface CredentialItem {
  title: string;
  subtitle: string;
  date: string;
  url: string;
  kind?: 'Certificate' | 'Award & Membership';
}

interface CredentialViewerModalProps {
  items: CredentialItem[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function CredentialViewerModal({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}: CredentialViewerModalProps) {
  const [zoom, setZoom] = useState(1);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const current = items[activeIndex];
  const safeUrl = current ? sanitizeCredentialUrl(current.url) : null;
  const hasMultiple = items.length > 1;
  const isImage = safeUrl ? /\.(jpe?g|png|webp|avif)$/i.test(safeUrl) : false;
  const isPdf = safeUrl ? isPdfUrl(safeUrl) : false;

  useEffect(() => {
    setZoom(1);
  }, [activeIndex]);

  useEffect(() => {
    closeBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!current) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [current, activeIndex, hasMultiple, items.length, onChangeIndex, onClose]);

  if (!current || !safeUrl) return null;

  const goPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="credential-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="alpine-panel-strong animate-modal-in relative flex h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl sm:h-[88vh] sm:rounded-2xl"
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
        </div>
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[var(--teal)]">
              <span className="inline-flex items-center gap-1">
                <BadgeCheck className="h-3.5 w-3.5 text-[var(--apricot)]" />
                {current.kind ?? 'Verified credential'}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[var(--muted)]">
                <Calendar className="h-3 w-3" />
                {current.date}
              </span>
              {hasMultiple && (
                <span className="alpine-chip rounded-full px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--text)]">
                  {activeIndex + 1} / {items.length}
                </span>
              )}
            </div>
            <h3
              id="credential-modal-title"
              className="heading-3d-sm mt-1 truncate text-base text-[var(--text)] sm:text-xl"
            >
              {current.title}
            </h3>
            <p className="truncate text-xs text-[var(--muted)]">{current.subtitle}</p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous credential"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next credential"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close credential preview"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[var(--surface)]">
          {isImage ? (
            <>
              <div className="flex items-center justify-end gap-1.5 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)]"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[48px] text-center font-mono text-xs font-bold text-[var(--text)] tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)]"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="flex flex-1 items-center justify-center overflow-auto p-3 sm:p-5">
                <img
                  src={safeUrl}
                  alt={`${current.title} credential`}
                  decoding="async"
                  onClick={() => setZoom((z) => (z > 1 ? 1 : 1.75))}
                  title={zoom > 1 ? 'Click to reset zoom' : 'Click to zoom in'}
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: 'center center',
                  }}
                  className={`max-h-full max-w-full rounded-lg object-contain shadow-md transition-transform duration-200 ${
                    zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                />
              </div>
            </>
          ) : isPdf ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 text-xs sm:hidden">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--muted)]">
                  <FileText className="h-3.5 w-3.5 text-[var(--teal)]" />
                  PDF document
                </span>
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[var(--teal)] underline underline-offset-2"
                >
                  Open full-screen PDF
                </a>
              </div>
              <div className="relative flex-1 overflow-hidden">
                <object
                  data={`${safeUrl}#view=FitH&toolbar=0&navpanes=0`}
                  type="application/pdf"
                  aria-label={`${current.title} PDF`}
                  className="h-full w-full"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-glass-strong)] text-[var(--teal)]">
                      <FileText className="h-7 w-7" />
                    </div>
                    <div className="max-w-sm">
                      <p className="text-sm font-bold text-[var(--text)]">
                        Inline PDF preview isn&apos;t supported on this browser
                      </p>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        Open the document directly in a new tab or download it for full pinch-to-zoom viewing.
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open PDF
                      </a>
                      <a
                        href={safeUrl}
                        download
                        className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs"
                      >
                        <Download className="h-3.5 w-3.5 text-[var(--teal)]" />
                        Download
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            </>
          ) : null}
        </div>

        <div className="flex flex-col gap-2.5 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="hidden text-xs font-medium text-[var(--muted)] sm:block">
            {hasMultiple ? 'Tip: Use Left / Right arrow keys to browse credentials' : 'Verified document'}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5">
            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[var(--teal)]" />
              <span>Open tab</span>
            </a>
            <a
              href={safeUrl}
              download
              className="btn-primary inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
