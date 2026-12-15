import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../models/portfolioData';

export function HeaderNavView({ theme, onToggleTheme, onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('projects');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-sm tracking-tight">
          <img
            src={PROFILE.avatar}
            alt={PROFILE.avatarAlt}
            className="w-7 h-7 rounded-full object-cover object-[center_20%] border border-[var(--border-strong)]"
          />
          <span>{PROFILE.brand}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-[13.5px] text-[var(--text-muted)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 transition-colors ${
                  isActive ? 'text-[var(--text)] font-medium' : 'hover:text-[var(--text)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--accent)] rounded-full" aria-hidden="true" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs border border-[var(--border)] bg-[var(--surface-1)] hover:border-[var(--border-strong)] active:scale-95 transition-transform"
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--surface-1)] hover:border-[var(--border-strong)] active:scale-95 transition-transform"
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border)]"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[1.5px] bg-[var(--accent)] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--border)] bg-[var(--surface-1)] px-4 py-2 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm hover:bg-[var(--surface-2)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
