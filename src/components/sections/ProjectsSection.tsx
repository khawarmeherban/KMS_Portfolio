import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

interface ProjectsSectionProps {
  onHoverProject: (index: number) => void;
}

function ProjectCard({
  project,
  onHoverChange,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  onHoverChange: (hovered: boolean) => void;
  onOpenCaseStudy: (p: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef<boolean | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current === null) {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    if (reducedMotionRef.current || window.innerWidth < 1024) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    onHoverChange(false);
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <article
      ref={cardRef}
      data-no-canvas-drag="true"
      onMouseEnter={() => onHoverChange(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="alpine-panel flex flex-col justify-between rounded-2xl p-6 transition-transform duration-200 will-change-transform"
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="alpine-chip rounded-full px-3 py-1 text-xs font-bold text-[var(--teal)]">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
            <span className="h-2 w-2 rotate-45 bg-[var(--apricot)]" />
            {project.statusLabel}
          </span>
        </div>

        <h3 className="heading-3d-sm text-xl text-[var(--text)] sm:text-2xl">{project.title}</h3>
        <p className="mt-1 text-xs font-bold text-[var(--teal)]">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="alpine-chip rounded-md px-2.5 py-1 text-xs font-semibold"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
          >
            Live demo
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs"
          >
            <Github className="h-3.5 w-3.5 text-[var(--teal)]" />
            GitHub
            <ArrowUpRight className="h-3 w-3" />
          </a>
        )}

        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[var(--teal)]" />
          Case study
        </button>
      </div>
    </article>
  );
}

export function ProjectsSection({ onHoverProject }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Featured projects"
          title="Selected AI systems and full-stack platforms"
          description="Hover any project card to highlight its floating diamond over the mountain peaks, or open a case study for architecture notes."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PORTFOLIO_CONFIG.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onHoverChange={(hovered) => onHoverProject(hovered ? index : -1)}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-start">
          <a
            href={PORTFOLIO_CONFIG.links.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
          >
            <Github className="h-4 w-4 text-[var(--teal)]" />
            Explore more repositories on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="alpine-panel-strong relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-bold text-[var(--teal)]">
              Case study · {selectedProject.category}
            </span>
            <h3 id="case-study-title" className="heading-3d-sm mt-1.5 text-2xl sm:text-3xl">
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[var(--muted)]">
              {selectedProject.subtitle}
            </p>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-[var(--text)]">
              <div>
                <h4 className="mb-1.5 text-xs font-bold text-[var(--teal)]">Overview</h4>
                <p className="text-[var(--muted)]">{selectedProject.caseStudy.overview}</p>
              </div>

              <div>
                <h4 className="mb-1.5 text-xs font-bold text-[var(--teal)]">Problem statement</h4>
                <p className="text-[var(--muted)]">{selectedProject.caseStudy.problem}</p>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-bold text-[var(--teal)]">
                  Architecture and approach
                </h4>
                <ul className="space-y-2 text-[var(--muted)]">
                  {selectedProject.caseStudy.architecture.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--teal)]" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-bold text-[var(--teal)]">Key highlights</h4>
                <ul className="space-y-2 text-[var(--muted)]">
                  {selectedProject.caseStudy.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-bold text-[var(--teal)]">Technology stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="alpine-chip rounded-md px-2.5 py-1 text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
                >
                  Open live demo
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
                >
                  <Github className="h-3.5 w-3.5 text-[var(--teal)]" />
                  View on GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
