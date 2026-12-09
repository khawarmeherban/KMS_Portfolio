/**
 * Fixed top navigation bar with active-section tracking, animated mobile drawer,
 * Day/Night theme toggle, and a zero-rerender gradient scroll progress bar driven by --scroll-progress.
 * Library: lucide-react — lightweight tree-shakeable SVG icons (Menu, Moon, Sun, X).
 */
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

  const isScrolled = activeSection !== 'hero';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b border-[var(--border)] bg-[var(--surface-glass-strong)] backdrop-blur-md transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_10px_30px_-14px_var(--shadow-strong)]' : 'shadow-none'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="group flex items-center gap-2.5"
            aria-label="Khawar Meherban Shah — Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs font-bold tracking-wider text-[var(--teal)] shadow-[inset_0_1px_0_0_var(--specular)] transition-colors group-hover:border-[var(--teal)]">
              {PORTFOLIO_CONFIG.brand.monogram}
            </span>
            <span className="hidden font-[var(--font-display)] text-sm font-bold tracking-tight text-[var(--text)] sm:inline">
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
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[var(--teal)]/14 text-[var(--teal)] ring-1 ring-[var(--teal)]/35'
                      : 'text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--apricot)]"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'day' ? 'Switch to night theme' : 'Switch to day theme'}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--text)] shadow-[inset_0_1px_0_0_var(--specular)] transition-colors hover:border-[var(--teal)]"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[var(--teal)] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="animate-drawer-in border-t border-[var(--border)] bg-[var(--surface-glass-strong)] px-4 py-3 lg:hidden"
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
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[var(--teal)]/14 text-[var(--teal)] ring-1 ring-[var(--teal)]/35'
                        : 'text-[var(--text)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-[var(--apricot)]"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </nav>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-transparent"
        >
          <div
            style={{ transform: 'scaleX(var(--scroll-progress, 0))' }}
            className="h-full w-full origin-left bg-gradient-to-r from-[var(--teal)] to-[var(--apricot)]"
          />
        </div>
      </header>

      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/35 backdrop-blur-[2px] lg:hidden"
        />
      )}
    </>
  );
}
