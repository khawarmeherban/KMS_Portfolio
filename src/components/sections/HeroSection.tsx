/**
 * Section 1 (Hero): Clean, airy editorial hero over the 3D Karakoram mountain world.
 * Monumental Space Grotesk display typography breathes over an atmospheric legibility scrim,
 * paired with a zero-rerender 3D-tilting frosted-glass statement & CTA plinth with pointer-tracking
 * specular sheen.
 */
import {
  ArrowDown,
  ArrowDownRight,
  Download,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Mountain,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { useTilt3D } from '../../hooks/useTilt3D';

export function HeroSection() {
  const { brand, links } = PORTFOLIO_CONFIG;
  const plinthTilt = useTilt3D<HTMLDivElement>({ maxTilt: 4.5, scale: 1.008 });
  const emblemTilt = useTilt3D<HTMLDivElement>({ maxTilt: 10, scale: 1.03 });

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between pt-28 pb-8 sm:pt-32 md:pb-10"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 items-start justify-between gap-10 px-4 pb-28 sm:px-8 sm:pb-36 md:items-center md:pb-10">
        <div className="relative max-w-xl lg:max-w-[36rem]">
          {/* Soft radial legibility scrim so Day-mode text never washes out over bright snow peaks */}
          <div
            aria-hidden="true"
            className="hero-legibility-scrim pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 rounded-[3rem] blur-2xl"
          />

          {/* Understated mono telemetry eyebrow */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass-strong)] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wide text-[var(--teal)] shadow-[inset_0_1px_0_0_var(--specular)] backdrop-blur-md">
            <Mountain className="h-3.5 w-3.5 text-[var(--apricot)]" />
            <span>{brand.location}</span>
            <span className="h-1 w-1 rounded-full bg-[var(--apricot)]" />
            <span className="text-[var(--text)]">AI &amp; Full-Stack</span>
          </div>

          {/* Monumental fluid display typography */}
          <h1 className="heading-3d hero-display-title">
            {brand.fullName}
          </h1>

          <p className="mt-4 font-mono text-xs font-semibold tracking-tight text-[var(--teal)] sm:text-sm">
            {brand.headlineRoles}
          </p>

          {/* Compact tactile 3D-tilting frosted-glass plinth (zero React re-renders) */}
          <div className="mt-7">
            <div
              ref={plinthTilt.ref}
              data-no-canvas-drag="true"
              onMouseMove={plinthTilt.onMouseMove}
              onMouseLeave={plinthTilt.onMouseLeave}
              className="alpine-panel tilt-card overflow-hidden rounded-2xl p-5 sm:p-6"
            >
              <div className="relative z-[3]">
                <p className="text-[15px] leading-relaxed font-medium text-[var(--text)] sm:text-base">
                  {brand.heroStatement}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="btn-primary btn-shimmer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
                  >
                    See my projects
                    <ArrowDownRight className="h-4 w-4" />
                  </a>

                  <a
                    href={links.resumeUrl}
                    download
                    className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm"
                  >
                    <Download className="h-4 w-4 text-[var(--teal)]" />
                    Download CV
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[var(--border)] pt-4 text-xs font-bold text-[var(--muted)]">
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--teal)]"
                  >
                    <Github className="h-4 w-4 text-[var(--teal)]" />
                    GitHub
                  </a>
                  <a
                    href={links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--teal)]"
                  >
                    <Linkedin className="h-4 w-4 text-[var(--teal)]" />
                    LinkedIn
                  </a>
                  <a
                    href={links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--teal)]"
                  >
                    <Facebook className="h-4 w-4 text-[var(--teal)]" />
                    Facebook
                  </a>
                  <a
                    href={links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--teal)]"
                  >
                    <Instagram className="h-4 w-4 text-[var(--teal)]" />
                    Instagram
                  </a>
                  <a
                    href={`mailto:${links.email}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--teal)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--teal)]" />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Creative Floating 3D Orbital AI-Karakoram Emblem (desktop right) */}
        <div className="animate-card-float hidden xl:flex xl:flex-col xl:items-center">
          <div
            ref={emblemTilt.ref}
            data-no-canvas-drag="true"
            onMouseMove={emblemTilt.onMouseMove}
            onMouseLeave={emblemTilt.onMouseLeave}
            className="alpine-panel tilt-card relative flex h-56 w-56 flex-col items-center justify-center overflow-hidden rounded-full p-4 text-center"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <g className="animate-orbit-slow" style={{ transformOrigin: '110px 110px' }}>
                <circle
                  cx="110"
                  cy="110"
                  r="96"
                  fill="none"
                  stroke="var(--teal)"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                />
                <circle cx="110" cy="14" r="4" fill="var(--apricot)" />
              </g>
              <g className="animate-orbit-reverse" style={{ transformOrigin: '110px 110px' }}>
                <circle
                  cx="110"
                  cy="110"
                  r="76"
                  fill="none"
                  stroke="var(--apricot)"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
                <circle cx="186" cy="110" r="3" fill="var(--teal)" />
              </g>
              {/* Stylized Karakoram peak vector */}
              <path
                d="M58 134 L94 82 L112 104 L134 72 L164 134"
                fill="none"
                stroke="var(--teal)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-75"
              />
              <path
                d="M94 82 L101 94 L108 88"
                fill="none"
                stroke="var(--apricot)"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-[3] mt-16 flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-widest text-[var(--teal)] uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[var(--apricot)]" />
                  <span className="relative h-2 w-2 rounded-full bg-[var(--apricot)]" />
                </span>
                KMS · STUDIO
              </span>
              <span className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                LLMs · CV · 3D Web
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Frosted glass horizon controls */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-8">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-glass)] px-3.5 py-1.5 text-xs font-bold text-[var(--text)] shadow-[inset_0_1px_0_0_var(--specular)] backdrop-blur-md transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
        >
          <ArrowDown className="animate-float-subtle h-3.5 w-3.5 text-[var(--apricot)]" />
          <span>Scroll to explore</span>
        </a>

        <p className="rounded-full border border-[var(--border)] bg-[var(--surface-glass)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--muted)] shadow-[inset_0_1px_0_0_var(--specular)] backdrop-blur-md">
          Click peaks for gradient descent · Drag to orbit
        </p>
      </div>
    </section>
  );
}
