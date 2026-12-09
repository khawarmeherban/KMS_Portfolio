/**
 * Voluntary Service & Community Leadership 3D Showcase.
 * Features:
 * - Interactive 3-Stop Geographic Service Route (Karachi 2012-2018 -> Rawalpindi 2023-2025 -> Udaan 2024-Present)
 * - Tactile 3D-tilting Udaan Ongoing Spotlight with pointer-tracking specular sheen and 4 mentorship pillars
 * - 3D-tilting chronological volunteering timeline with smooth accordion expansion
 * - Responsive 3D-tilting Verified Community & Scouting Certificate plaques
 * Libraries:
 * - react: 3D mouse-tilt, specular sheen, and interactive timeline expansion state.
 * - lucide-react: Icons for education, mentorship, teamwork, leadership, and outdoor scouting.
 */
import { useRef, useState } from 'react';
import {
  BadgeCheck,
  BookHeart,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  ExternalLink,
  Eye,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Mountain,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type CertificationItem } from '../../data/portfolio';
import { useTilt3D } from '../../hooks/useTilt3D';

interface VoluntaryServiceSectionProps {
  onPreviewCertificate: (cert: CertificationItem) => void;
}

const PILLAR_ICONS: Record<string, typeof BookOpen> = {
  academic: BookOpen,
  stem: Cpu,
  'soft-skills': Users,
  thematic: Lightbulb,
};

const ROUTE_STOPS = [
  { id: 'ismaili-scouts', label: 'Clifton, Karachi', years: '2012 – 2018', role: 'Ismaili Scouts' },
  { id: 'rawalpindi-jk', label: 'Rawalpindi', years: '2023 – 2025', role: 'Jamatkhana Volunteer' },
  { id: 'udaan', label: 'Rawalpindi', years: '2024 – Present', role: 'Udaan Mentor' },
] as const;

export function VoluntaryServiceSection({ onPreviewCertificate }: VoluntaryServiceSectionProps) {
  const { community } = PORTFOLIO_CONFIG;
  const [expandedId, setExpandedId] = useState<string>('ismaili-scouts');
  const [udaanHighlighted, setUdaanHighlighted] = useState(false);
  const udaanSectionRef = useRef<HTMLDivElement>(null);
  const udaanTilt = useTilt3D<HTMLElement>({ maxTilt: 3.5, scale: 1.006 });

  const focusUdaan = () => {
    udaanSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setUdaanHighlighted(true);
    window.setTimeout(() => setUdaanHighlighted(false), 1200);
  };

  return (
    <div data-no-canvas-drag="true" className="alpine-panel rounded-2xl p-5 sm:p-8">
      {/* Section Header */}
      <div className="border-b border-[var(--border)] pb-6">
        <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
          <HeartHandshake className="h-4 w-4 text-[var(--apricot)]" />
          <span>05 · Community impact · 2012 – Present</span>
        </div>
        <h3 className="heading-3d-sm text-2xl text-[var(--text)] sm:text-[1.85rem]">
          {community.heading}
        </h3>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
          {community.intro}
        </p>

        {/* Interactive 3-Stop Service Route Ribbon */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          {ROUTE_STOPS.map((stop, idx) => {
            const isOngoing = stop.id === 'udaan';
            const isSelected = isOngoing || expandedId === stop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => {
                  if (isOngoing) {
                    focusUdaan();
                  } else {
                    setExpandedId(stop.id);
                  }
                }}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-[border-color,background-color] duration-200 ${isOngoing
                  ? 'border-[var(--apricot)] bg-[var(--surface-glass-strong)]'
                  : isSelected
                    ? 'border-[var(--teal)] bg-[var(--surface-glass-strong)]'
                    : 'border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--teal)]'
                  }`}
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] font-bold text-[var(--teal)]">
                    0{idx + 1} · {stop.years}
                  </span>
                  <span className="block truncate text-xs font-extrabold text-[var(--text)]">
                    {stop.role}
                  </span>
                  <span className="block truncate text-[11px] text-[var(--muted)]">
                    {stop.label}
                  </span>
                </div>
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${isOngoing ? 'bg-[var(--apricot)]' : 'bg-[var(--teal)]'
                    }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Prominent Tactile 3D Ongoing Initiative: Udaan (2024 - Present) */}
      <div ref={udaanSectionRef} className="mt-6">
        <article
          ref={udaanTilt.ref}
          onMouseMove={udaanTilt.onMouseMove}
          onMouseLeave={udaanTilt.onMouseLeave}
          className={`tilt-card relative overflow-hidden rounded-2xl border border-[var(--border-strong)] border-l-4 border-l-[var(--apricot)] bg-[var(--surface-subtle)] p-5 shadow-md sm:p-7 ${udaanHighlighted ? 'ring-2 ring-[var(--apricot)]' : ''
            }`}
        >

          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="animate-orbit-slow pointer-events-none absolute -top-10 -right-10 h-48 w-48 opacity-20"
          >
            <circle
              cx="110"
              cy="110"
              r="90"
              fill="none"
              stroke="var(--teal)"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
            <circle cx="110" cy="110" r="60" fill="none" stroke="var(--apricot)" strokeWidth="1.2" />
            <circle cx="110" cy="110" r="32" fill="none" stroke="var(--teal)" strokeWidth="1" />
          </svg>

          <div style={{ transform: 'translateZ(20px)' }} className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--apricot)] bg-[var(--surface)] px-3 py-1 text-xs font-extrabold text-[var(--text)]">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[var(--apricot)]" />
                    <span className="relative h-2 w-2 rounded-full bg-[var(--apricot)]" />
                  </span>
                  Ongoing commitment · {community.period}
                </span>
                <span className="alpine-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-[var(--teal)]">
                  <BookHeart className="h-3.5 w-3.5" />
                  {community.role}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--teal)]" />
                Rawalpindi · Sunday Learning Camps
              </span>
            </div>

            <h4 className="heading-3d-sm mt-4 text-xl text-[var(--text)] sm:text-2xl">
              {community.initiative}
            </h4>
            <p className="mt-1 text-xs font-bold text-[var(--teal)]">{community.organization}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
              {community.summary}
            </p>

            {/* 4 Structured Mentorship Pillars */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {community.udaanPillars.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || BookOpen;
                return (
                  <div
                    key={pillar.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-glass-strong)] p-4.5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[var(--teal)] hover:shadow-md"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--teal)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h5 className="text-sm font-extrabold text-[var(--text)]">{pillar.title}</h5>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {pillar.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--muted)]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--teal)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </article>
      </div>

      {/* Vertical Volunteering Journey Timeline (2012 - 2025) */}
      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-extrabold tracking-wide text-[var(--teal)] uppercase">
            Foundations in community service (2012 – 2025)
          </h4>
          <span className="text-xs font-semibold text-[var(--muted)]">
            Select a milestone to inspect responsibilities
          </span>
        </div>

        <div className="relative pl-9 sm:pl-11">
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-[15px] w-0.5 bg-[var(--border)]"
          />

          <div className="space-y-4">
            {community.volunteeringTimeline.map((entry, idx) => {
              const isScouts = entry.id === 'ismaili-scouts';
              const Icon = isScouts ? Compass : ShieldCheck;
              const isOpen = expandedId === entry.id;

              return (
                <article
                  key={entry.id}
                  className={`relative rounded-2xl border bg-[var(--surface-subtle)] transition-[border-color,box-shadow] duration-200 hover:border-[var(--teal)] ${isOpen ? 'border-[var(--apricot)]/70 shadow-md' : 'border-[var(--border)]'
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : entry.id)}
                    aria-label={`Toggle ${entry.organization}`}
                    className={`absolute top-5 -left-9 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform duration-200 hover:scale-105 sm:-left-11 ${isOpen
                      ? 'border-[var(--apricot)] bg-[var(--apricot)] text-[var(--apricot-ink)]'
                      : 'border-[var(--teal)] bg-[var(--surface-glass-strong)] text-[var(--teal)]'
                      }`}
                  >
                    <Icon className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : entry.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-3 p-4.5 text-left sm:p-5.5"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[var(--teal)]">
                          <Calendar className="h-3 w-3 text-[var(--apricot)]" />
                          {entry.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)]">
                          <MapPin className="h-3 w-3 text-[var(--teal)]" />
                          {entry.location}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[var(--muted)]">
                          0{idx + 1}
                        </span>
                      </div>

                      <h5 className="heading-3d-sm mt-2 text-lg text-[var(--text)] sm:text-xl">
                        {entry.organization}
                      </h5>
                      <p className="mt-0.5 text-xs font-bold text-[var(--teal)]">{entry.role}</p>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                        {entry.themeNote}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.values.map((val) => (
                          <span
                            key={val}
                            className="alpine-chip rounded-md px-2 py-0.5 text-[11px] font-semibold"
                          >
                            {val}
                          </span>
                        ))}
                      </div>
                    </div>

                    <span
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--teal)] transition-transform duration-300 ${isOpen
                        ? 'rotate-180 border-[var(--teal)] bg-[var(--teal)] text-[var(--teal-contrast)]'
                        : ''
                        }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[var(--border)] bg-[var(--surface-glass-strong)] px-4.5 pt-4 pb-5 sm:px-5.5">
                        <p className="mb-3 text-xs font-bold text-[var(--teal)]">
                          Key voluntary responsibilities
                        </p>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {entry.responsibilities.map((resp, rIdx) => (
                            <li
                              key={rIdx}
                              className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3 text-xs leading-relaxed text-[var(--muted)]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--teal)]" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>

                        {'campsAndActivities' in entry && entry.campsAndActivities && (
                          <div className="mt-4 rounded-xl border border-[var(--border)] border-l-[3px] border-l-[var(--apricot)] bg-[var(--surface-subtle)] p-4">
                            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[var(--text)]">
                              <Mountain className="h-4 w-4 text-[var(--apricot)]" />
                              <span>Scout camps & outdoor activities</span>
                            </div>
                            <ul className="space-y-1.5">
                              {entry.campsAndActivities.map((camp, cIdx) => (
                                <li
                                  key={cIdx}
                                  className="flex items-start gap-2 text-xs text-[var(--muted)]"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--apricot)]" />
                                  <span>{camp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Verified Community & Scouting Certificates */}
      <div className="mt-8 border-t border-[var(--border)] pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wide text-[var(--teal)] uppercase">
            <BadgeCheck className="h-4 w-4 text-[var(--apricot)]" />
            <span>Verified community & scouting certificates</span>
          </div>
          <span className="text-xs font-semibold text-[var(--muted)]">
            {community.communityCertificates.length} verified records
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {community.communityCertificates.map((cert) => (
            <article
              key={`${cert.title}-${cert.date}`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[var(--teal)] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--teal)] transition-transform duration-300 group-hover:rotate-12">
                    <Compass className="h-4 w-4 text-[var(--apricot)]" />
                  </span>
                  <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[var(--teal)]">
                    <Calendar className="h-3 w-3 text-[var(--apricot)]" />
                    {cert.date}
                  </span>
                </div>
                <h5 className="mt-3 text-sm leading-snug font-extrabold text-[var(--text)]">
                  {cert.title}
                </h5>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{cert.issuer}</p>
              </div>

              {cert.certificateUrl && (
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                  <button
                    type="button"
                    onClick={() => onPreviewCertificate(cert)}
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
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
