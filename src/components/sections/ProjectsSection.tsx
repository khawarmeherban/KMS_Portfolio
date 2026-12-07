import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

function TiltProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  index: number;
  onOpenCaseStudy: (p: ProjectItem) => void;
}) {
  const tiltRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 1024) return;
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    el.style.setProperty('--mx', `${localX}px`);
    el.style.setProperty('--my', `${localY}px`);
    const x = localX / rect.width - 0.5;
    const y = localY / rect.height - 0.5;
    const rotateX = (-y * 6).toFixed(2);
    const rotateY = (x * 6).toFixed(2);
    el.style.transition = 'transform 0.12s ease-out';
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(4px)`;
  };

  const handleMouseLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.07 }}
      className="flex"
    >
      <div
        ref={tiltRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-panel glass-panel-hover spotlight-card group relative flex w-full flex-col overflow-hidden rounded-3xl will-change-transform"
      >
      {/* Project Visual Preview or Configurable Screenshot */}
      <div className="relative h-52 w-full overflow-hidden border-b border-white/[0.08] bg-[#0B111E] sm:h-56">
        {project.previewImage ? (
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-6">
            <div
              className="pointer-events-none absolute inset-0 opacity-25 transition-opacity duration-500 group-hover:opacity-40"
              style={{
                background: `radial-gradient(circle at 80% 20%, ${project.accentFrom}, transparent 60%), radial-gradient(circle at 20% 85%, ${project.accentTo}, transparent 55%)`,
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-70" />

            <div className="relative flex items-center justify-between">
              <span className="rounded-full border border-white/15 bg-[#080B12]/70 px-3 py-1 font-mono text-[11px] text-[#E2E8F0] backdrop-blur-md">
                {project.category}
              </span>
              <span className="font-mono text-xs text-[#929BAC]">0{index + 1}</span>
            </div>

            {/* Abstract architectural schematic preview */}
            <div className="relative my-auto flex items-center justify-between gap-4 py-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: project.accentFrom }}
                  />
                  <span className="font-mono text-[11px] tracking-wider text-[#9AC0FF] uppercase">
                    {project.statusLabel}
                  </span>
                </div>
                <p className="font-display text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">
                  {project.title}
                </p>
              </div>
              <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#080B12]/70 backdrop-blur-md sm:flex">
                <Layers className="h-8 w-8" style={{ color: project.accentFrom }} />
              </div>
            </div>

            <div className="relative flex items-center gap-2 text-[11px] font-mono text-[#929BAC]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accentFrom }} />
              <span className="truncate">{project.technologies.slice(0, 3).join(' · ')}</span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="text-xl font-semibold text-[#F5F7FA] sm:text-2xl">{project.title}</h3>
          <p className="mt-1 text-xs font-medium text-[#4D8DFF]">{project.subtitle}</p>
          <p className="mt-3.5 text-sm leading-relaxed text-[#929BAC]">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/[0.08] bg-[#080B12]/70 px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#4D8DFF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3B7CEB]"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#101827] px-4 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#4D8DFF]/50"
            >
              <Github className="h-3.5 w-3.5 text-[#4D8DFF]" />
              GitHub
              <ArrowUpRight className="h-3 w-3 opacity-70" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-4 py-2 text-xs font-medium text-[#D8C9FF] transition-colors hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/20"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Case Study
          </button>
        </div>
      </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title="Selected AI systems, web platforms, and full-stack products."
          description="Each project reflects practical problem-solving across computer vision, generative AI, educational platforms, and multi-vendor commerce."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.projects.map((project, index) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={PORTFOLIO_CONFIG.links.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#101827]/75 px-6 py-3 text-sm font-medium text-[#F5F7FA] transition-all hover:border-[#4D8DFF]/50 hover:bg-[#101827]"
          >
            <Github className="h-4 w-4 text-[#4D8DFF]" />
            Explore More Repositories on GitHub
            <ArrowUpRight className="h-4 w-4 text-[#929BAC]" />
          </a>
        </div>
      </div>

      {/* Detailed Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060A]/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#080B12]/80 text-[#929BAC] transition-colors hover:border-white/25 hover:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs tracking-[0.18em] text-[#4D8DFF] uppercase">
                Case Study · {selectedProject.category}
              </span>
              <h3 id="case-study-title" className="mt-2 text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm text-[#9AC0FF]">{selectedProject.subtitle}</p>

              <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#CBD5E1]">
                <div>
                  <h4 className="mb-2 font-mono text-xs tracking-widest text-[#929BAC] uppercase">
                    Overview
                  </h4>
                  <p>{selectedProject.caseStudy.overview}</p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs tracking-widest text-[#929BAC] uppercase">
                    Problem Statement
                  </h4>
                  <p>{selectedProject.caseStudy.problem}</p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs tracking-widest text-[#929BAC] uppercase">
                    Architecture & Approach
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.caseStudy.architecture.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D8DFF]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs tracking-widest text-[#929BAC] uppercase">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.caseStudy.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs tracking-widest text-[#929BAC] uppercase">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#080B12]/80 px-3 py-1 font-mono text-xs text-[#E2E8F0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4D8DFF] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    Open Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101827] px-5 py-2.5 text-xs font-medium text-[#F5F7FA] hover:border-[#4D8DFF]/50"
                  >
                    <Github className="h-3.5 w-3.5 text-[#4D8DFF]" />
                    View on GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
