/**
 * Site footer displaying brand identity, quick section links, and social profiles.
 * Library: lucide-react — crisp inline SVG icons (ArrowUp, Github, Linkedin, Mail).
 */
import { ArrowUp, Facebook, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export function Footer() {
  const { brand, links, navigation } = PORTFOLIO_CONFIG;
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface-glass-strong)] py-10 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--teal)]/50 to-transparent"
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-8 md:flex-row">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-2.5 md:justify-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-bold text-[var(--teal)] shadow-[inset_0_1px_0_0_var(--specular)]">
              {brand.monogram}
            </span>
            <span className="font-[var(--font-display)] text-sm font-bold tracking-tight text-[var(--text)]">
              {brand.fullName}
            </span>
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
            href={links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
          >
            <Instagram className="h-4 w-4" />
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

      <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[var(--border)] px-4 pt-5 text-xs text-[var(--muted)] sm:flex-row sm:px-8">
        <span>© {year} {brand.fullName}. All rights reserved.</span>
        <a
          href="#hero"
          className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 font-bold text-[var(--text)] transition-colors hover:border-[var(--teal)] hover:text-[var(--teal)]"
        >
          <ArrowUp className="h-3.5 w-3.5 text-[var(--teal)] transition-transform duration-200 group-hover:-translate-y-0.5" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
