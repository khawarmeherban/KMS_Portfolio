import { ArrowDownRight, Download, Github, Linkedin, Mail, Mountain } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export function HeroSection() {
  const { brand, links } = PORTFOLIO_CONFIG;

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col justify-start pt-24 pb-64 sm:pt-28 md:justify-center md:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="alpine-panel max-w-xl rounded-2xl p-6 sm:p-9">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-bold text-[var(--teal)]">
            <Mountain className="h-3.5 w-3.5 text-[var(--apricot)]" />
            <span>{brand.location}</span>
          </div>

          <h1 className="heading-3d text-4xl leading-[1.04] text-[var(--text)] sm:text-5xl lg:text-[3.5rem]">
            {brand.fullName}
          </h1>

          <p className="mt-3.5 text-sm font-bold text-[var(--teal)] sm:text-base">
            {brand.headlineRoles}
          </p>

          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            {brand.heroStatement}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
            >
              See my projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={links.resumeUrl}
              download
              className="btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm"
            >
              <Download className="h-4 w-4 text-[var(--teal)]" />
              Download CV
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="alpine-chip inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <Github className="h-4 w-4 text-[var(--teal)]" />
              GitHub
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="alpine-chip inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <Linkedin className="h-4 w-4 text-[var(--teal)]" />
              LinkedIn
            </a>
            <a
              href={`mailto:${links.email}`}
              className="alpine-chip inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
            >
              <Mail className="h-4 w-4 text-[var(--teal)]" />
              Email
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
