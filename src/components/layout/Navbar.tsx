import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';
import type { ThemeMode } from '../../three/KarakoramWorld';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border)] bg-[var(--surface-glass-strong)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-2.5"
          aria-label="Khawar Meherban Shah — Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] border-b-2 border-b-[var(--teal)] bg-[var(--surface)] text-xs font-extrabold tracking-wider text-[var(--teal)]">
            {PORTFOLIO_CONFIG.brand.monogram}
          </span>
          <span className="hidden text-sm font-bold text-[var(--text)] sm:inline">
            {PORTFOLIO_CONFIG.brand.fullName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {PORTFOLIO_CONFIG.navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--teal)] text-[var(--teal-contrast)]'
                    : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'day' ? 'Switch to night theme' : 'Switch to day theme'}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] border-b-2 border-b-[var(--teal)] bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--text)] transition-colors hover:border-[var(--teal)]"
          >
            {theme === 'day' ? (
              <>
                <Moon className="h-4 w-4 text-[var(--teal)]" />
                <span className="hidden sm:inline">Night</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 text-[var(--apricot)]" />
                <span className="hidden sm:inline">Day</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--surface-glass-strong)] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-[var(--teal)] text-[var(--teal-contrast)]'
                      : 'text-[var(--text)] hover:bg-[var(--surface)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
