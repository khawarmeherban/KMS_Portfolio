import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export function Footer() {
  const { brand, links, navigation } = PORTFOLIO_CONFIG;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#06080E] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-2.5 md:justify-start">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4D8DFF]/35 bg-[#101827] font-display text-xs font-bold tracking-widest text-gradient-brand">
              {brand.monogram}
            </span>
            <span className="font-display text-sm font-semibold text-[#F5F7FA]">
              {brand.fullName}
            </span>
          </div>
          <p className="mt-2 text-xs text-[#929BAC]">{brand.primaryTagline}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs text-[#929BAC] transition-colors hover:text-[#F5F7FA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#101827]/70 text-[#929BAC] transition-colors hover:border-[#4D8DFF]/50 hover:text-[#F5F7FA]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#101827]/70 text-[#929BAC] transition-colors hover:border-[#4D8DFF]/50 hover:text-[#F5F7FA]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${links.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#101827]/70 text-[#929BAC] transition-colors hover:border-[#4D8DFF]/50 hover:text-[#F5F7FA]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/[0.06] px-5 pt-6 text-center text-xs text-[#64748B] sm:px-8">
        © {year} {brand.fullName}. Engineered with React, TypeScript, Tailwind CSS & Three.js.
      </div>
    </footer>
  );
}
