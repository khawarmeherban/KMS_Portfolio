import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BadgeCheck,
  BookHeart,
  BookOpen,
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  ShieldCheck,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type CertificationItem } from '../../data/portfolio';
import { CertificateCarousel3D } from '../ui/CertificateCarousel3D';
import { SectionHeading } from '../ui/SectionHeading';

interface CertificatePreview {
  title: string;
  subtitle: string;
  date: string;
  url: string;
}

type CertFilter = 'all' | 'google' | 'cisco' | 'other';

function getIssuerMeta(issuer: string): { code: string; group: Exclude<CertFilter, 'all'>; accent: 'teal' | 'apricot' } {
  const lower = issuer.toLowerCase();
  if (lower.includes('google')) return { code: 'GO', group: 'google', accent: 'teal' };
  if (lower.includes('cisco')) return { code: 'CS', group: 'cisco', accent: 'teal' };
  if (lower.includes('navttc')) return { code: 'NV', group: 'other', accent: 'apricot' };
  if (lower.includes('learnobots')) return { code: 'LB', group: 'other', accent: 'apricot' };
  if (lower.includes('michigan')) return { code: 'UM', group: 'other', accent: 'teal' };
  return { code: 'PS', group: 'other', accent: 'apricot' };
}

function getAwardMeta(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes('champion')) {
    return { label: 'Fellowship', icon: Trophy, accent: 'apricot' as const };
  }
  if (lower.includes('member')) {
    return { label: 'Society', icon: ShieldCheck, accent: 'teal' as const };
  }
  if (lower.includes('scout')) {
    return { label: 'Leadership', icon: Compass, accent: 'teal' as const };
  }
  return { label: 'Competition', icon: Award, accent: 'apricot' as const };
}

export function AboutSection() {
  const { about, brand, education, community } = PORTFOLIO_CONFIG;
  const [activeCertificate, setActiveCertificate] = useState<CertificatePreview | null>(null);
  const [certFilter, setCertFilter] = useState<CertFilter>('all');
  const portraitRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef<boolean | null>(null);

  const filteredCertifications = useMemo(() => {
    if (certFilter === 'all') return education.certifications;
    return education.certifications.filter((cert) => getIssuerMeta(cert.issuer).group === certFilter);
  }, [certFilter, education.certifications]);

  const verifiedCount = useMemo(
    () => education.certifications.filter((c) => Boolean(c.certificateUrl)).length,
    [education.certifications]
  );

  const openCertModal = (cert: CertificationItem) => {
    if (!cert.certificateUrl) return;
    setActiveCertificate({
      title: cert.title,
      subtitle: cert.issuer,
      date: cert.date,
      url: cert.certificateUrl,
    });
  };

  useEffect(() => {
    if (!activeCertificate) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCertificate(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCertificate]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current === null) {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    if (reducedMotionRef.current || window.innerWidth < 1024) return;
    const el = portraitRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;
  };

  const handlePortraitLeave = () => {
    const el = portraitRef.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title="Engineering, education, and community"
          description={brand.secondaryTagline}
        />

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div
            ref={portraitRef}
            data-no-canvas-drag="true"
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            className="alpine-panel overflow-hidden rounded-2xl transition-transform duration-200 will-change-transform lg:col-span-4"
          >
            <div className="aspect-[4/4.3] w-full overflow-hidden bg-[var(--surface)]">
              <img
                src={brand.portraits.studio}
                alt="Khawar Meherban Shah — AI Engineer and Full-Stack Developer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="space-y-3 p-5">
              <div>
                <h3 className="heading-3d-sm text-lg text-[var(--text)]">{brand.fullName}</h3>
                <p className="text-xs font-bold text-[var(--teal)]">AI & Full-Stack Engineer</p>
              </div>

              <div className="space-y-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--teal)]" />
                  <span>{brand.location}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]" />
                  <span>{brand.languages.join(' · ')}</span>
                </div>
              </div>
            </div>
          </div>

          <div data-no-canvas-drag="true" className="alpine-panel rounded-2xl p-6 sm:p-8 lg:col-span-8">
            <div className="space-y-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'font-semibold text-[var(--text)]' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <h4 className="mb-3 text-xs font-bold text-[var(--teal)]">
                Core areas of research and engineering
              </h4>
              <div className="flex flex-wrap gap-2">
                {about.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="alpine-chip rounded-lg px-3 py-1.5 text-xs font-semibold"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-3.5 border-t border-[var(--border)] pt-5 sm:grid-cols-3">
              {about.milestones.map((m) => (
                <div
                  key={m.year}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4"
                >
                  <p className="text-xs font-bold text-[var(--teal)]">{m.year}</p>
                  <h4 className="mt-1 text-sm font-extrabold text-[var(--text)]">{m.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div data-no-canvas-drag="true" className="alpine-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <h3 className="heading-3d-sm text-2xl text-[var(--text)]">{education.degree}</h3>
              <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
                {education.institution}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5 text-xs font-semibold">
                <span className="alpine-chip inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[var(--teal)]" />
                  {education.graduationYear}
                </span>
                <span className="alpine-chip inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5">
                  CGPA: <strong className="text-[var(--teal)]">{education.cgpa}</strong> (
                  {education.percentage})
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Undergraduate thesis</span>
                </div>
                <p className="text-sm font-extrabold text-[var(--text)]">
                  “{education.thesis.title}”
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                  {education.thesis.description}
                </p>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  Supervisor:{' '}
                  <span className="font-semibold text-[var(--text)]">
                    {education.thesis.supervisor}
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
                  <BookOpen className="h-4 w-4" />
                  <span>Relevant coursework</span>
                </div>
                <ul className="space-y-2.5">
                  {education.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {education.priorEducation.map((edu) => (
                  <div
                    key={edu.qualification}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-extrabold text-[var(--text)]">
                        {edu.qualification}
                      </p>
                      <span className="shrink-0 text-[11px] font-bold text-[var(--teal)]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--muted)]">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div data-no-canvas-drag="true" className="alpine-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
                <BadgeCheck className="h-4 w-4" />
                <span>Verified courses and certifications</span>
              </div>
              <h3 className="heading-3d-sm text-2xl text-[var(--text)]">
                Credentials and continuous training
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                {education.certifications.length} completed programs · {verifiedCount} with
                verified certificates ready to preview
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter certifications by issuer"
              className="flex flex-wrap gap-1.5"
            >
              {(
                [
                  { id: 'all', label: `All (${education.certifications.length})` },
                  { id: 'google', label: 'Google' },
                  { id: 'cisco', label: 'Cisco' },
                  { id: 'other', label: 'National & STEM' },
                ] as const
              ).map((tab) => {
                const active = certFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCertFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[var(--teal)] text-[var(--teal-contrast)]'
                        : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--teal)] hover:text-[var(--text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <CertificateCarousel3D
            certifications={filteredCertifications}
            onPreview={openCertModal}
          />
        </div>

        <div data-no-canvas-drag="true" className="alpine-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
                <Trophy className="h-4 w-4 text-[var(--apricot)]" />
                <span>Awards and memberships</span>
              </div>
              <h3 className="heading-3d-sm text-2xl text-[var(--text)]">
                Honors, fellowships, and engineering societies
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                {education.awards.length} verified recognitions and professional memberships
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {education.awards.map((award, idx) => {
              const meta = getAwardMeta(award.title);
              const Icon = meta.icon;
              const isApricot = meta.accent === 'apricot';
              return (
                <article
                  key={award.title}
                  className={`group relative flex flex-col justify-between rounded-xl border border-[var(--border)] border-b-[3px] bg-[var(--surface-subtle)] p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                    isApricot
                      ? 'border-b-[var(--apricot)] hover:border-[var(--apricot)]'
                      : 'border-b-[var(--teal)] hover:border-[var(--teal)]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-[var(--surface)] ${
                            isApricot
                              ? 'border-[var(--apricot)] text-[var(--apricot)]'
                              : 'border-[var(--teal)] text-[var(--teal)]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="block text-[11px] font-bold text-[var(--teal)]">
                            {meta.label}
                          </span>
                          <span className="text-[11px] font-semibold text-[var(--muted)]">
                            0{idx + 1}
                          </span>
                        </div>
                      </div>

                      <span className="alpine-chip inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[var(--text)]">
                        <Calendar className="h-3 w-3 text-[var(--teal)]" />
                        {award.period}
                      </span>
                    </div>

                    <h4 className="heading-3d-sm mt-4 text-lg leading-snug text-[var(--text)]">
                      {award.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                      {award.organization}
                    </p>
                  </div>

                  {award.certificateUrl ? (
                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCertificate({
                            title: award.title,
                            subtitle: award.organization,
                            date: award.period,
                            url: award.certificateUrl!,
                          })
                        }
                        className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View credential
                      </button>
                      <a
                        href={award.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${award.title} credential in new tab`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ) : (
                    <div className="mt-5 border-t border-[var(--border)] pt-3.5 text-xs font-semibold text-[var(--muted)]">
                      Community leadership record
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div data-no-canvas-drag="true" className="alpine-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
                <BookHeart className="h-4 w-4 text-[var(--apricot)]" />
                <span>Community impact</span>
              </div>
              <h3 className="heading-3d-sm text-2xl text-[var(--text)]">
                {community.organization}
              </h3>
              <p className="mt-1 text-xs font-bold text-[var(--teal)]">{community.initiative}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {community.summary}
              </p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {community.contributions.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-no-canvas-drag="true" className="alpine-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2 text-xs font-bold text-[var(--teal)]">
            <UserCheck className="h-4 w-4 text-[var(--apricot)]" />
            <span>Academic referees</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {education.references.map((ref) => (
              <div
                key={ref.email}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4.5"
              >
                <div>
                  <h4 className="heading-3d-sm text-base text-[var(--text)]">{ref.name}</h4>
                  <p className="mt-1 text-xs font-semibold text-[var(--teal)]">{ref.role}</p>
                  <p className="mt-1.5 text-xs text-[var(--muted)]">{ref.context}</p>
                </div>
                <div className="mt-3.5 border-t border-[var(--border)] pt-2.5">
                  <a
                    href={`mailto:${ref.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text)] transition-colors hover:text-[var(--teal)]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[var(--teal)]" />
                    {ref.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeCertificate && (
        <div
          onClick={() => setActiveCertificate(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="alpine-panel-strong relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <span className="text-xs font-bold text-[var(--teal)]">
                  Verified credential · {activeCertificate.date}
                </span>
                <h3
                  id="certificate-modal-title"
                  className="heading-3d-sm mt-1 text-xl text-[var(--text)] sm:text-2xl"
                >
                  {activeCertificate.title}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{activeCertificate.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--teal)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-4 flex h-[58vh] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {/\.(jpe?g|png|webp)$/i.test(activeCertificate.url) ? (
                <img
                  src={activeCertificate.url}
                  alt={`${activeCertificate.title} Certificate`}
                  decoding="async"
                  className="h-full w-full object-contain p-2"
                />
              ) : (
                <iframe
                  src={`${activeCertificate.url}#toolbar=0&navpanes=0`}
                  title={`${activeCertificate.title} Certificate`}
                  className="h-full w-full"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <a
                href={activeCertificate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[var(--teal)]" />
                Open in new tab
              </a>
              <a
                href={activeCertificate.url}
                download
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                Download certificate
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
