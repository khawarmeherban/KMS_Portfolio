import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface CertificatePreview {
  title: string;
  subtitle: string;
  date: string;
  url: string;
}

export function EducationSection() {
  const { education } = PORTFOLIO_CONFIG;
  const [activeCertificate, setActiveCertificate] = useState<CertificatePreview | null>(null);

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

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education & Credentials"
          title="Academic foundation, thesis research, certifications, and recognitions."
          description="Structured software engineering education complemented by verified industry certifications and engineering society memberships."
        />

        {/* Primary Degree & Thesis Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-panel glass-panel-hover relative overflow-hidden rounded-3xl p-7 sm:p-10"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#4D8DFF]/15 blur-3xl" />

          <div className="relative grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4D8DFF]/30 bg-[#4D8DFF]/10 px-3.5 py-1.5 font-mono text-xs text-[#9AC0FF]">
                <GraduationCap className="h-4 w-4 text-[#4D8DFF]" />
                <span>Undergraduate Degree</span>
              </div>

              <h3 className="text-2xl font-bold text-[#F5F7FA] sm:text-3xl">{education.degree}</h3>
              <p className="mt-2 text-lg font-medium text-[#CBD5E1]">{education.institution}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#080B12]/70 px-4 py-2.5">
                  <Calendar className="h-4 w-4 text-[#4D8DFF]" />
                  <span className="font-mono text-xs font-medium text-[#F5F7FA]">
                    {education.graduationYear}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-2xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-4 py-2.5">
                  <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
                  <span className="font-mono text-xs text-[#D8C9FF]">CGPA:</span>
                  <span className="font-mono text-sm font-semibold text-[#F5F7FA]">
                    {education.cgpa}
                  </span>
                  <span className="hidden font-mono text-xs text-[#929BAC] sm:inline">
                    ({education.percentage})
                  </span>
                </div>
              </div>

              {/* Undergraduate Thesis */}
              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#080B12]/65 p-5">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs tracking-wider text-[#9AC0FF] uppercase">
                  <FileText className="h-3.5 w-3.5 text-[#4D8DFF]" />
                  <span>Undergraduate Thesis</span>
                </div>
                <p className="font-display text-base font-semibold text-[#F5F7FA]">
                  “{education.thesis.title}”
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#929BAC] sm:text-sm">
                  {education.thesis.description}
                </p>
                <p className="mt-2.5 font-mono text-[11px] text-[#929BAC]">
                  Supervisor: <span className="text-[#CBD5E1]">{education.thesis.supervisor}</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#080B12]/65 p-6 lg:col-span-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-[#4D8DFF] uppercase">
                <BookOpen className="h-4 w-4" />
                <span>Relevant Coursework</span>
              </div>
              <ul className="space-y-3">
                {education.focus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#CBD5E1]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D8DFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Certifications & Awards Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#4D8DFF] uppercase">
              <BadgeCheck className="h-4 w-4" />
              <span>Verified Courses & Certifications</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {education.certifications.map((cert, idx) => {
                const isLastOdd =
                  education.certifications.length % 2 === 1 &&
                  idx === education.certifications.length - 1;
                return (
                  <div
                    key={`${cert.title}-${cert.date}`}
                    className={`group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080B12]/65 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4D8DFF]/40 hover:bg-[#0B1220]/85 ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#F5F7FA]">{cert.title}</p>
                      <p className="mt-1 text-xs text-[#929BAC]">{cert.issuer}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2">
                      <span className="font-mono text-[11px] text-[#4D8DFF]">{cert.date}</span>
                      {cert.certificateUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveCertificate({
                              title: cert.title,
                              subtitle: cert.issuer,
                              date: cert.date,
                              url: cert.certificateUrl!,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-[#4D8DFF]/30 bg-[#4D8DFF]/10 px-2.5 py-1 font-mono text-[10px] font-medium text-[#9AC0FF] transition-colors hover:border-[#4D8DFF]/65 hover:bg-[#4D8DFF]/20 hover:text-white"
                        >
                          <Eye className="h-3 w-3" />
                          View
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#8B5CF6] uppercase">
              <Award className="h-4 w-4" />
              <span>Awards & Memberships</span>
            </div>
            <div className="space-y-3.5">
              {education.awards.map((award) => (
                <div
                  key={award.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#080B12]/65 p-4 transition-all hover:border-[#8B5CF6]/45 hover:bg-[#0B1220]/85"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[#F5F7FA]">{award.title}</p>
                    <span className="font-mono text-[11px] text-[#D8C9FF]">{award.period}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#929BAC]">{award.organization}</p>
                  {award.certificateUrl && (
                    <div className="mt-3 flex justify-end border-t border-white/[0.06] pt-2.5">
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
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1 font-mono text-[10px] font-medium text-[#D8C9FF] transition-colors hover:border-[#8B5CF6]/65 hover:bg-[#8B5CF6]/20 hover:text-white"
                      >
                        <Eye className="h-3 w-3" />
                        View Credential
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Certificate PDF Preview Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060A]/85 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl p-5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-[#4D8DFF] uppercase">
                    Verified Credential · {activeCertificate.date}
                  </span>
                  <h3
                    id="certificate-modal-title"
                    className="mt-1 text-xl font-bold text-[#F5F7FA] sm:text-2xl"
                  >
                    {activeCertificate.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#929BAC] sm:text-sm">
                    {activeCertificate.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#080B12]/80 text-[#929BAC] transition-colors hover:border-white/25 hover:text-[#F5F7FA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-4 flex h-[60vh] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B111E]">
                {/\.(jpe?g|png|webp)$/i.test(activeCertificate.url) ? (
                  <img
                    src={activeCertificate.url}
                    alt={`${activeCertificate.title} Certificate`}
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

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <a
                  href={activeCertificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101827] px-4 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#4D8DFF]/50"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#4D8DFF]" />
                  Open in New Tab
                </a>
                <a
                  href={activeCertificate.url}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[#4D8DFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3B7CEB]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Certificate
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
