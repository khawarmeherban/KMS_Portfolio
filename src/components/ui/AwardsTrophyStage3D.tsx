/**
 * 3D Alpine Honor Plaques & Rotating Medallions for Awards and Memberships.
 * Uses CSS Grid face-stacking ([grid-area:1/1]) instead of fixed-height absolute positioning
 * so both front and back 3D flip faces auto-size cleanly with zero clipping on 360px phones.
 * Applies UI hierarchy: #1 award spans full width (md:col-span-2) above a symmetrical 2x2 grid.
 * Libraries:
 * - react: Per-plaque 3D mouse-tilt, specular sheen, and 180-degree 3D flip state.
 * - lucide-react: Trophy, ShieldCheck, Award, Compass, and flip/preview icons.
 */
import { useState } from 'react';
import {
  Award,
  BadgeCheck,
  Calendar,
  Compass,
  ExternalLink,
  Eye,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { AwardItem } from '../../data/portfolio';
import { useTilt3D } from '../../hooks/useTilt3D';

interface AwardsTrophyStage3DProps {
  awards: AwardItem[];
  onPreviewAward: (award: AwardItem) => void;
}

function getAwardMeta(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes('champion')) {
    return {
      label: 'Fellowship honor',
      badge: 'FELLOWSHIP',
      icon: Trophy,
      accent: 'apricot' as const,
      summary:
        'Recognized for youth leadership and community impact across the One Million Leaders Asia Fellowship cohort.',
    };
  }
  if (lower.includes('member')) {
    return {
      label: 'Engineering society',
      badge: 'IAENG · 504337',
      icon: ShieldCheck,
      accent: 'teal' as const,
      summary:
        'Active member across AI, Computer Science, Internet Computing & Software Engineering societies.',
    };
  }
  if (lower.includes('summer fiesta') || lower.includes('appreciation')) {
    return {
      label: 'Teaching appreciation',
      badge: 'AI & WEB',
      icon: Sparkles,
      accent: 'apricot' as const,
      summary:
        'Awarded for valuable contribution in Web Development & AI Automation at Islamabad Model College for Girls F-7/4.',
    };
  }
  if (lower.includes('scout')) {
    return {
      label: 'Youth leadership',
      badge: 'LEADERSHIP',
      icon: Compass,
      accent: 'teal' as const,
      summary:
        'Six years of structured community service, teamwork, and youth leadership with Ismaili Scouts in Karachi.',
    };
  }
  return {
    label: 'Global competition',
    badge: 'IMAGINE CUP',
    icon: Award,
    accent: 'apricot' as const,
    summary:
      'Represented Karakoram International University as a national participant in Microsoft Imagine Cup.',
  };
}

function AwardPlaque3D({
  award,
  index,
  featured = false,
  onPreview,
}: {
  award: AwardItem;
  index: number;
  featured?: boolean;
  onPreview: (award: AwardItem) => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const tilt = useTilt3D<HTMLDivElement>({
    maxTilt: featured ? 4.5 : 7,
    scale: 1.008,
    disabled: flipped,
  });

  const meta = getAwardMeta(award.title);
  const Icon = meta.icon;
  const isApricot = meta.accent === 'apricot';

  return (
    <div
      style={{ perspective: '1150px' }}
      className={`group relative w-full ${featured ? 'md:col-span-2' : ''}`}
    >
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : undefined,
        }}
        className="tilt-card grid w-full rounded-2xl transition-transform duration-500 ease-out"
      >
        {/* Front 3D Plaque (auto-sizes cleanly in grid cell 1/1) */}
        <article
          style={{
            gridArea: '1 / 1',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
          }}
          className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[var(--surface-subtle)] p-5 shadow-[inset_0_1px_0_0_var(--specular),0_12px_28px_-14px_var(--shadow-color)] sm:p-6 ${
            isApricot ? 'border-[var(--apricot)]/45' : 'border-[var(--border-strong)]'
          }`}
        >

          {/* Topographic decorative corner contour */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="pointer-events-none absolute -top-8 -right-8 h-36 w-36 opacity-20"
          >
            <circle
              cx="90"
              cy="90"
              r="76"
              fill="none"
              stroke="var(--teal)"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
            <circle cx="90" cy="90" r="54" fill="none" stroke="var(--apricot)" strokeWidth="1" />
            <circle cx="90" cy="90" r="32" fill="none" stroke="var(--teal)" strokeWidth="1" />
          </svg>

          <div style={{ transform: 'translateZ(24px)' }} className="relative">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center sm:h-12 sm:w-12">
                  <span
                    className={`absolute inset-0 rounded-full border-2 border-dashed transition-transform duration-700 group-hover:rotate-90 ${
                      isApricot ? 'border-[var(--apricot)]' : 'border-[var(--teal)]'
                    }`}
                  />
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border bg-[var(--surface)] sm:h-9 sm:w-9 ${
                      isApricot
                        ? 'border-[var(--apricot)] text-[var(--apricot)]'
                        : 'border-[var(--teal)] text-[var(--teal)]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>

                <div>
                  <span className="block text-[11px] font-bold text-[var(--teal)]">
                    {meta.label}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[var(--muted)]">
                    0{index + 1} · {meta.badge}
                  </span>
                </div>
              </div>

              <span className="alpine-chip inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[var(--text)]">
                <Calendar className="h-3 w-3 text-[var(--teal)]" />
                {award.period}
              </span>
            </div>

            <h4
              className={`heading-3d-sm mt-4 leading-snug text-[var(--text)] ${
                featured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
              }`}
            >
              {award.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              {award.organization}
            </p>
            {featured && (
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                {meta.summary}
              </p>
            )}
          </div>

          <div
            style={{ transform: 'translateZ(30px)' }}
            className="relative mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5"
          >
            {award.certificateUrl ? (
              <button
                type="button"
                onClick={() => onPreview(award)}
                className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
              >
                <Eye className="h-3.5 w-3.5" />
                Preview credential
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
                <BadgeCheck className="h-3.5 w-3.5 text-[var(--teal)]" />
                Verified record
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                tilt.onMouseLeave();
                setFlipped(true);
              }}
              aria-label={`Flip ${award.title} plaque for details`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <RotateCw className="h-3.5 w-3.5 text-[var(--teal)]" />
              3D Flip
            </button>
          </div>
        </article>

        {/* Back 3D Official Record Side (same grid cell 1/1 -> zero overflow) */}
        <article
          style={{
            gridArea: '1 / 1',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className={`flex flex-col justify-between rounded-2xl border bg-[var(--surface-glass-strong)] p-5 shadow-[inset_0_1px_0_0_var(--specular),0_12px_28px_-14px_var(--shadow-color)] sm:p-6 ${
            isApricot ? 'border-[var(--apricot)]/50' : 'border-[var(--teal)]/50'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--teal)]">
                <BadgeCheck className="h-4 w-4 text-[var(--apricot)]" />
                Official record · 0{index + 1}
              </span>
              <span className="font-mono text-[11px] font-bold text-[var(--muted)]">
                {award.period}
              </span>
            </div>

            <h4 className="heading-3d-sm mt-3.5 text-base text-[var(--text)] sm:text-lg">
              {award.title}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              {meta.summary}
            </p>
            <p className="mt-2 text-xs font-semibold text-[var(--teal)]">{award.organization}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
            <div className="flex items-center gap-2">
              {award.certificateUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => onPreview(award)}
                    className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <a
                    href={award.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${award.title} in new tab`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--teal)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <RotateCw className="h-3.5 w-3.5 text-[var(--teal)]" />
              Front
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

export function AwardsTrophyStage3D({ awards, onPreviewAward }: AwardsTrophyStage3DProps) {
  const isOddCount = awards.length % 2 === 1;
  return (
    <div className="mt-6 grid gap-5 md:grid-cols-2">
      {awards.map((award, idx) => (
        <AwardPlaque3D
          key={award.title}
          award={award}
          index={idx}
          featured={isOddCount && idx === 0}
          onPreview={onPreviewAward}
        />
      ))}
    </div>
  );
}
