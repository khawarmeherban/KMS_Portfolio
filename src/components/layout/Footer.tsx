import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export function Footer() {
  const { brand, links, navigation } = PORTFOLIO_CONFIG;
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface-glass-strong)] py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-8 md:flex-row">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-2.5 md:justify-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] border-b-2 border-b-[var(--teal)] bg-[var(--surface)] text-xs font-extrabold text-[var(--teal)]">
              {brand.monogram}
            </span>
            <span className="text-sm font-bold text-[var(--text)]">{brand.fullName}</span>
          </div>
          <p className="mt-1.5 text-xs text-[var(--muted)]">{brand.primaryTagline}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-semibold text-[var(--muted)] transition-colors hover:text-[var(--teal)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${links.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl border-t border-[var(--border)] px-4 pt-5 text-center text-xs text-[var(--muted)] sm:px-8">
        © {year} {brand.fullName}. Built with React, TypeScript, Tailwind CSS and Three.js.
      </div>
    </footer>
  );
}
