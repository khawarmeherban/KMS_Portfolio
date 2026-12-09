/**
 * Interactive 3D Education Observatory: CGPA radial telemetry ring, 3-tab explorer
 * (Thesis Blueprint, Coursework, Academic Path), and a 3D-tilting 4-Pillar Academic Compass.
 * Libraries:
 * - react: Active tab, active coursework pillar, and 3D compass tilt state.
 * - lucide-react: Academic, portal, and pillar icons.
 */
import { useState } from 'react';
import {
  BadgeCheck,
  BookOpen,
  Calendar,
  Compass,
  Cpu,
  Database,
  FileText,
  GraduationCap,
  MapPin,
  Shield,
  Sigma,
  Users,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { useTilt3D } from '../../hooks/useTilt3D';

type EduTab = 'thesis' | 'coursework' | 'journey';

const COURSE_PILLARS = [
  { id: 'ai', label: 'AI & Big Data', icon: Cpu, index: 0, angle: -90 },
  { id: 'systems', label: 'Systems & DB', icon: Database, index: 1, angle: 0 },
  { id: 'cloud', label: 'Cloud & SE', icon: Compass, index: 2, angle: 90 },
  { id: 'math', label: 'Mathematics', icon: Sigma, index: 3, angle: 180 },
] as const;

const THESIS_PORTALS = [
  { label: 'Citizen Portal', icon: Users },
  { label: 'Police Portal', icon: Shield },
  { label: 'Operator Desk', icon: Cpu },
  { label: 'Admin Analytics', icon: Database },
];

export function EducationShowcase3D() {
  const { education } = PORTFOLIO_CONFIG;
  const [activeTab, setActiveTab] = useState<EduTab>('thesis');
  const [activePillar, setActivePillar] = useState<number>(0);
  const compassTilt = useTilt3D<HTMLDivElement>({ maxTilt: 5.5, scale: 1.01 });

  const cgpaRatio = 3.03 / 4.0;
  const ringCircumference = 2 * Math.PI * 36;
  const ringOffset = ringCircumference * (1 - cgpaRatio);

  return (
    <div data-no-canvas-drag="true" className="alpine-panel rounded-2xl p-5 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-[var(--apricot)]" />
              <span>01 · Education &amp; academic foundation</span>
            </span>
            <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-sans text-[11px] font-bold tracking-normal text-[var(--text)] normal-case">
              <BadgeCheck className="h-3.5 w-3.5 text-[var(--apricot)]" />
              {education.attestation}
            </span>
          </div>
          <h3 className="heading-3d-sm text-2xl text-[var(--text)] sm:text-[1.75rem]">
            {education.degree}
          </h3>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] sm:text-sm">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--teal)]" />
            <span>{education.institution}</span>
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Explore education details"
          className="segmented-rail"
        >
          {(
            [
              { id: 'thesis', label: 'Thesis Blueprint' },
              { id: 'coursework', label: 'Coursework' },
              { id: 'journey', label: 'Academic Path' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[var(--teal)] text-[var(--teal-contrast)] shadow-sm'
                    : 'text-[var(--muted)] hover:bg-[var(--surface-glass-strong)] hover:text-[var(--text)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
        {/* Left Interactive Academic Stage */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-7">
          {/* Precision CGPA & Timeline Telemetry Strip */}
          <div className="grid gap-3.5 sm:grid-cols-12">
            <div className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:col-span-7">
              <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                <svg viewBox="0 0 88 88" className="h-20 w-20 -rotate-90" aria-hidden="true">
                  <circle
                    cx="44"
                    cy="44"
                    r="36"
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="44"
                    cy="44"
                    r="36"
                    fill="none"
                    stroke="var(--teal)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-sm font-extrabold text-[var(--text)]">3.03</span>
                  <span className="font-mono text-[11px] font-semibold text-[var(--muted)]">/ 4.0</span>
                </div>
              </div>

              <div className="min-w-0">
                <span className="text-[11px] font-bold text-[var(--teal)]">BSc Standing</span>
                <p className="mt-0.5 text-sm font-extrabold text-[var(--text)]">
                  CGPA {education.cgpa}
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{education.percentage}</p>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--teal)]">
                <Calendar className="h-3.5 w-3.5 text-[var(--apricot)]" />
                Session & Result
              </span>
              <p className="mt-1.5 text-sm font-extrabold text-[var(--text)]">
                2018 – 2022
              </p>
              <p className="mt-0.5 text-xs text-[var(--muted)]">Result Declared Oct 2023</p>
            </div>
          </div>

          {/* Dynamic Tab Content */}
          {activeTab === 'thesis' && (
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[var(--border)] border-b-[3px] border-b-[var(--teal)] bg-[var(--surface-subtle)] p-5">
              <svg
                aria-hidden="true"
                viewBox="0 0 220 120"
                className="pointer-events-none absolute -right-4 -bottom-4 h-32 w-52 opacity-15"
              >
                <path
                  d="M0 95 L55 45 L105 70 L165 20 L220 65"
                  fill="none"
                  stroke="var(--teal)"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 108 L65 62 L120 82 L175 40 L220 80"
                  fill="none"
                  stroke="var(--apricot)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
              </svg>

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--teal)]">
                    <FileText className="h-3.5 w-3.5 text-[var(--apricot)]" />
                    Undergraduate thesis blueprint
                  </span>
                  <span className="alpine-chip rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[var(--text)]">
                    Supervisor: {education.thesis.supervisor}
                  </span>
                </div>

                <h4 className="heading-3d-sm mt-2.5 text-lg text-[var(--text)] sm:text-xl">
                  “{education.thesis.title}”
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                  {education.thesis.description}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {THESIS_PORTALS.map((portal) => {
                    const PIcon = portal.icon;
                    return (
                      <div
                        key={portal.label}
                        className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-glass-strong)] px-2.5 py-2 text-[11px] font-bold text-[var(--text)]"
                      >
                        <PIcon className="h-3.5 w-3.5 shrink-0 text-[var(--teal)]" />
                        <span className="truncate">{portal.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'coursework' && (
            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              {COURSE_PILLARS.map((pillar) => {
                const PIcon = pillar.icon;
                const isSelected = activePillar === pillar.index;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.index)}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-200 ${
                      isSelected
                        ? 'border-[var(--teal)] bg-[var(--surface-glass-strong)] ring-2 ring-[var(--apricot)]/70'
                        : 'border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--teal)]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
                      <PIcon className="h-4 w-4 text-[var(--apricot)]" />
                      <span>{pillar.label}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                      {education.focus[pillar.index]}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'journey' && (
            <div className="relative flex-1 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5">
              <div
                aria-hidden="true"
                className="absolute top-8 bottom-8 left-8 w-0.5 bg-[var(--teal)]/40"
              />
              <div className="space-y-4">
                <div className="relative pl-10">
                  <span className="absolute top-1 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--apricot)] bg-[var(--apricot)] font-mono text-[11px] font-extrabold text-[var(--apricot-ink)]">
                    03
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[var(--text)]">
                      {education.degree}
                    </h4>
                    <span className="font-mono text-xs font-bold text-[var(--teal)]">2018 – 2022</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{education.institution}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[var(--teal)]">
                      <BadgeCheck className="h-3 w-3 text-[var(--apricot)]" />
                      {education.attestation}
                    </span>
                  </div>
                </div>

                {education.priorEducation.map((edu, idx) => (
                  <div key={edu.qualification} className="relative pl-10">
                    <span className="absolute top-1 left-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--teal)] bg-[var(--surface)] font-mono text-[11px] font-extrabold text-[var(--teal)]">
                      0{2 - idx}
                    </span>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[var(--text)]">
                        {edu.qualification}
                      </h4>
                      <span className="font-mono text-xs font-bold text-[var(--teal)]">{edu.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{edu.institution}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {'grade' in edu && edu.grade && (
                        <span className="alpine-chip rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[var(--text)]">
                          {edu.grade}
                        </span>
                      )}
                      {edu.attestation && (
                        <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[var(--teal)]">
                          <BadgeCheck className="h-3 w-3 text-[var(--apricot)]" />
                          {edu.attestation}
                        </span>
                      )}
                    </div>
                  </div>
                ))}

                <p className="border-t border-[var(--border)] pt-3 text-[11px] font-semibold text-[var(--muted)]">
                  Official HEC & IBCC attested transcripts are available on request for admissions or employment verification.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right 3D Interactive Academic Compass Card */}
        <div className="lg:col-span-5">
          <div
            ref={compassTilt.ref}
            onMouseMove={compassTilt.onMouseMove}
            onMouseLeave={compassTilt.onMouseLeave}
            className="tilt-card flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] p-5 shadow-[inset_0_1px_0_0_var(--specular)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--teal)]">
                <BookOpen className="h-4 w-4 text-[var(--apricot)]" />
                4-Pillar Academic Compass
              </span>
              <span className="font-mono text-[11px] font-bold text-[var(--muted)]">
                KIU · Gilgit
              </span>
            </div>

            {/* Interactive 4-Axis Compass Radar with clear N/E/S/W labels */}
            <div className="relative mx-auto my-4 flex h-56 w-full max-w-[280px] items-center justify-center">
              <svg
                viewBox="0 0 280 240"
                className="h-full w-full"
                role="group"
                aria-label="4-Pillar Academic Compass"
              >
                <circle
                  cx="140"
                  cy="120"
                  r="76"
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth="1"
                  strokeDasharray="4 5"
                  className="animate-orbit-slow"
                  style={{ transformOrigin: '140px 120px' }}
                />
                <circle cx="140" cy="120" r="50" fill="none" stroke="var(--border)" strokeWidth="1" />
                <circle cx="140" cy="120" r="26" fill="none" stroke="var(--border)" strokeWidth="1" />
                <line x1="140" y1="36" x2="140" y2="204" stroke="var(--border)" strokeWidth="1" />
                <line x1="56" y1="120" x2="224" y2="120" stroke="var(--border)" strokeWidth="1" />
                {/* Live radar sweep beam */}
                <g className="animate-radar-sweep" style={{ transformOrigin: '140px 120px' }}>
                  <line
                    x1="140"
                    y1="120"
                    x2="140"
                    y2="46"
                    stroke="var(--apricot)"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="140" cy="46" r="2.5" fill="var(--apricot)" fillOpacity="0.8" />
                </g>
                <polygon
                  points="140,52 206,120 140,186 74,120"
                  fill="var(--teal)"
                  fillOpacity="0.16"
                  stroke="var(--teal)"
                  strokeWidth="2"
                />
                {COURSE_PILLARS.map((pillar) => {
                  const rad = (pillar.angle * Math.PI) / 180;
                  const px = 140 + Math.cos(rad) * 66;
                  const py = 120 + Math.sin(rad) * 66;
                  const lx = 140 + Math.cos(rad) * 96;
                  const ly = 120 + Math.sin(rad) * 96;
                  const isActive = activePillar === pillar.index;
                  const anchor =
                    pillar.angle === 0 ? 'start' : pillar.angle === 180 ? 'end' : 'middle';
                  return (
                    <g
                      key={pillar.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${pillar.label} coursework`}
                      aria-pressed={isActive}
                      onClick={() => {
                        setActivePillar(pillar.index);
                        setActiveTab('coursework');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActivePillar(pillar.index);
                          setActiveTab('coursework');
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle
                        cx={px}
                        cy={py}
                        r={isActive ? 8.5 : 5.5}
                        fill={isActive ? 'var(--apricot)' : 'var(--surface)'}
                        stroke={isActive ? 'var(--apricot)' : 'var(--teal)'}
                        strokeWidth="2"
                      />
                      <text
                        x={pillar.angle === 0 ? lx - 14 : pillar.angle === 180 ? lx + 14 : lx}
                        y={pillar.angle === -90 ? ly - 2 : pillar.angle === 90 ? ly + 10 : ly + 4}
                        textAnchor={anchor}
                        className="fill-current font-mono text-[10px] font-bold"
                        style={{
                          fill: isActive ? 'var(--teal)' : 'var(--muted)',
                        }}
                      >
                        {pillar.label}
                      </text>
                    </g>
                  );
                })}
                <circle cx="140" cy="120" r="4.5" fill="var(--apricot)" />
              </svg>
            </div>

            {/* Active Pillar Detail Footer */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-glass-strong)] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[var(--teal)]">
                  {COURSE_PILLARS[activePillar].label}
                </span>
                <div className="flex gap-1">
                  {COURSE_PILLARS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePillar(p.index)}
                      aria-label={`Inspect ${p.label} coursework`}
                      className={`h-2 rounded-full transition-[width,background-color] duration-200 ${
                        activePillar === p.index
                          ? 'w-5 bg-[var(--apricot)]'
                          : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--muted)]'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                {education.focus[activePillar]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
