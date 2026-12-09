/**
 * Section 5 (About): Combines the zero-rerender 3D-tilting portrait, bio & milestones,
 * and lazy-loaded interactive 3D showcases (Education, Research, Certificates, Awards,
 * Voluntary Service, and the on-demand Credential Viewer Modal).
 */
import { lazy, Suspense, useMemo, useState } from 'react';
import {
  BadgeCheck,
  Globe2,
  Mail,
  MapPin,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type AwardItem, type CertificationItem } from '../../data/portfolio';
import { useReveal } from '../../hooks/useReveal';
import { useTilt3D } from '../../hooks/useTilt3D';
import type { CredentialItem } from '../ui/CredentialViewerModal';
import { SectionHeading } from '../ui/SectionHeading';

const EducationShowcase3D = lazy(() =>
  import('../ui/EducationShowcase3D').then((m) => ({ default: m.EducationShowcase3D }))
);
const ResearchInterestsSection = lazy(() =>
  import('../ui/ResearchInterestsSection').then((m) => ({ default: m.ResearchInterestsSection }))
);
const CertificateCarousel3D = lazy(() =>
  import('../ui/CertificateCarousel3D').then((m) => ({ default: m.CertificateCarousel3D }))
);
const AwardsTrophyStage3D = lazy(() =>
  import('../ui/AwardsTrophyStage3D').then((m) => ({ default: m.AwardsTrophyStage3D }))
);
const VoluntaryServiceSection = lazy(() =>
  import('../ui/VoluntaryServiceSection').then((m) => ({ default: m.VoluntaryServiceSection }))
);
const CredentialViewerModal = lazy(() =>
  import('../ui/CredentialViewerModal').then((m) => ({ default: m.CredentialViewerModal }))
);

type CertFilter = 'all' | 'google' | 'cisco' | 'other';

function getCertGroup(issuer: string): Exclude<CertFilter, 'all'> {
  const lower = issuer.toLowerCase();
  if (lower.includes('google')) return 'google';
  if (lower.includes('cisco')) return 'cisco';
  return 'other';
}

function PanelLoader({ label }: { label: string }) {
  return (
    <div className="alpine-panel mt-10 flex h-44 items-center justify-center rounded-2xl font-mono text-xs text-[var(--muted)] sm:mt-14">
      Loading {label}...
    </div>
  );
}

export function AboutSection() {
  const { about, brand, education, community } = PORTFOLIO_CONFIG;
  const [modalState, setModalState] = useState<{
    items: CredentialItem[];
    index: number;
  } | null>(null);
  const [certFilter, setCertFilter] = useState<CertFilter>('all');

  const reveal = useReveal<HTMLElement>();
  const portraitTilt = useTilt3D<HTMLDivElement>({ maxTilt: 6, scale: 1.01 });

  const filteredCertifications = useMemo(() => {
    if (certFilter === 'all') return education.certifications;
    return education.certifications.filter((cert) => getCertGroup(cert.issuer) === certFilter);
  }, [certFilter, education.certifications]);

  const verifiedCertItems = useMemo<CredentialItem[]>(
    () =>
      education.certifications
        .filter((c): c is CertificationItem & { certificateUrl: string } =>
          Boolean(c.certificateUrl)
        )
        .map((c) => ({
          title: c.title,
          subtitle: c.issuer,
          date: c.date,
          url: c.certificateUrl,
          kind: 'Certificate',
        })),
    [education.certifications]
  );

  const verifiedAwardItems = useMemo<CredentialItem[]>(
    () =>
      education.awards
        .filter((a): a is AwardItem & { certificateUrl: string } => Boolean(a.certificateUrl))
        .map((a) => ({
          title: a.title,
          subtitle: a.organization,
          date: a.period,
          url: a.certificateUrl,
          kind: 'Award & Membership',
        })),
    [education.awards]
  );

  const openCertModal = (cert: CertificationItem) => {
    if (!cert.certificateUrl) return;
    const idx = verifiedCertItems.findIndex((item) => item.url === cert.certificateUrl);
    setModalState({
      items: verifiedCertItems,
      index: idx >= 0 ? idx : 0,
    });
  };

  const openAwardModal = (award: AwardItem) => {
    if (!award.certificateUrl) return;
    const idx = verifiedAwardItems.findIndex((item) => item.url === award.certificateUrl);
    setModalState({
      items: verifiedAwardItems,
      index: idx >= 0 ? idx : 0,
    });
  };

  const verifiedCommunityItems = useMemo<CredentialItem[]>(
    () =>
      community.communityCertificates
        .filter((c): c is CertificationItem & { certificateUrl: string } =>
          Boolean(c.certificateUrl)
        )
        .map((c) => ({
          title: c.title,
          subtitle: c.issuer,
          date: c.date,
          url: c.certificateUrl,
          kind: 'Certificate',
        })),
    [community.communityCertificates]
  );

  const openCommunityCertModal = (cert: CertificationItem) => {
    if (!cert.certificateUrl) return;
    const idx = verifiedCommunityItems.findIndex((item) => item.url === cert.certificateUrl);
    setModalState({
      items: verifiedCommunityItems,
      index: idx >= 0 ? idx : 0,
    });
  };

  return (
    <section
      id="about"
      ref={reveal.ref}
      className={`reveal relative z-10 py-20 sm:py-28 ${reveal.visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title="Engineering, education, and community"
          description={brand.secondaryTagline}
        />

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div
            ref={portraitTilt.ref}
            data-no-canvas-drag="true"
            onMouseMove={portraitTilt.onMouseMove}
            onMouseLeave={portraitTilt.onMouseLeave}
            className="alpine-panel tilt-card overflow-hidden rounded-2xl lg:col-span-4"
          >
            <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[var(--surface)]">
              <img
                src={brand.portraits.studio}
                alt="Khawar Meherban Shah — AI Engineer and Full-Stack Developer"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Holographic corner brackets + live pulse badge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-[var(--teal)]/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-[var(--apricot)]/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[var(--apricot)]/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-[var(--teal)]/80"
              />
              <div className="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass-strong)] px-3 py-1 font-mono text-[11px] font-bold whitespace-nowrap text-[var(--text)] shadow-md backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-[var(--teal)]" />
                  <span className="relative h-2 w-2 rounded-full bg-[var(--teal)]" />
                </span>
                Karakoram · AI &amp; Web
              </div>
            </div>

            <div className="space-y-3 p-5">
              <div>
                <h3 className="heading-3d-sm text-lg text-[var(--text)]">{brand.fullName}</h3>
                <p className="text-xs font-bold text-[var(--teal)]">AI &amp; Full-Stack Engineer</p>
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

          <div
            data-no-canvas-drag="true"
            className="alpine-panel rounded-2xl p-6 sm:p-8 lg:col-span-8"
          >
            <div className="space-y-4 text-[15px] leading-relaxed text-[var(--muted)] sm:text-base">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'font-semibold text-[var(--text)]' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <h4 className="mb-3 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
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
                  <p className="font-mono text-xs font-bold text-[var(--teal)]">{m.year}</p>
                  <h4 className="mt-1 text-sm font-bold text-[var(--text)]">{m.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 01 · Education */}
        <div className="mt-10 sm:mt-14">
          <Suspense fallback={<PanelLoader label="education showcase" />}>
            <EducationShowcase3D />
          </Suspense>
        </div>

        {/* 02 · Research */}
        <div className="mt-10 sm:mt-14">
          <Suspense fallback={<PanelLoader label="research interests" />}>
            <ResearchInterestsSection />
          </Suspense>
        </div>

        {/* 03 · Credentials */}
        <div data-no-canvas-drag="true" className="alpine-panel mt-10 rounded-2xl p-5 sm:mt-14 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
                <BadgeCheck className="h-4 w-4" />
                <span>03 · Verified courses &amp; certifications</span>
              </div>
              <h3 className="heading-3d-sm text-2xl text-[var(--text)]">
                Credentials and continuous training
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                {education.certifications.length} completed programs · {verifiedCertItems.length}{' '}
                with verified certificates ready to preview
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter certifications by issuer"
              className="segmented-rail"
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

          <Suspense
            fallback={
              <div className="flex h-64 items-center justify-center font-mono text-xs text-[var(--muted)]">
                Loading 3D certificate deck...
              </div>
            }
          >
            <CertificateCarousel3D
              certifications={filteredCertifications}
              onPreview={openCertModal}
            />
          </Suspense>
        </div>

        {/* 04 · Honors */}
        <div data-no-canvas-drag="true" className="alpine-panel mt-10 rounded-2xl p-5 sm:mt-14 sm:p-8">
          <div className="flex flex-col gap-2 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
                <Trophy className="h-4 w-4 text-[var(--apricot)]" />
                <span>04 · Awards &amp; memberships</span>
              </div>
              <h3 className="heading-3d-sm text-2xl text-[var(--text)]">
                Honors, fellowships, and engineering societies
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)] sm:text-sm">
                Tilt any 3D honor plaque or click 3D Flip to inspect the official record.
              </p>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="flex h-52 items-center justify-center font-mono text-xs text-[var(--muted)]">
                Loading 3D honor plaques...
              </div>
            }
          >
            <AwardsTrophyStage3D awards={education.awards} onPreviewAward={openAwardModal} />
          </Suspense>
        </div>

        {/* 05 · Community */}
        <div className="mt-10 sm:mt-14">
          <Suspense fallback={<PanelLoader label="voluntary service" />}>
            <VoluntaryServiceSection onPreviewCertificate={openCommunityCertModal} />
          </Suspense>
        </div>

        {/* 06 · Referees */}
        <div data-no-canvas-drag="true" className="alpine-panel mt-10 rounded-2xl p-6 sm:mt-14 sm:p-8">
          <div className="mb-5 flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[var(--teal)] uppercase">
            <UserCheck className="h-4 w-4 text-[var(--apricot)]" />
            <span>06 · Academic referees</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {education.references.map((ref) => (
              <div
                key={ref.name}
                className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4.5"
              >
                <div>
                  <h4 className="heading-3d-sm text-base text-[var(--text)]">{ref.name}</h4>
                  <p className="mt-1 text-xs font-semibold text-[var(--teal)]">{ref.role}</p>
                  <p className="mt-1.5 text-xs text-[var(--muted)]">{ref.context}</p>
                </div>
                <div className="mt-3.5 border-t border-[var(--border)] pt-2.5">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] transition-colors hover:text-[var(--teal)]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[var(--teal)]" />
                    Contact details available upon request
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modalState && (
        <Suspense fallback={null}>
          <CredentialViewerModal
            items={modalState.items}
            activeIndex={modalState.index}
            onChangeIndex={(next) => setModalState((prev) => (prev ? { ...prev, index: next } : null))}
            onClose={() => setModalState(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
