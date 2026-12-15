import { ArrowRight, ArrowUpRight, Code2, Gamepad2, Smartphone } from 'lucide-react';
import { PROFILE } from '../models/portfolioData';
import { SpotlightCard } from '../components/SpotlightCard';
import { SocialIcon } from '../components/SocialIcon';

const DISCIPLINES = [
  { icon: Code2, label: 'Web', detail: 'React · Express · PHP' },
  { icon: Gamepad2, label: '3D & Games', detail: 'Roblox · Three.js' },
  { icon: Smartphone, label: 'Mobile', detail: 'Flutter · SQLite' },
];

export function HeroSectionView({ projects = [], activeProjectId, onSelectProject }) {
  function handleJumpProject(id) {
    onSelectProject?.(id);
    const el = document.getElementById('projects');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section className="py-8 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] gap-8 lg:gap-10 items-center">
        <div>
          <div
            data-hero-enter
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-1)] border border-[var(--border)] text-xs text-[var(--text-muted)] mb-5"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{PROFILE.availability}</span>
          </div>

          <h1
            data-hero-enter
            className="text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.04] tracking-[-0.038em] mb-4"
          >
            {PROFILE.headlineLine1}
            <br />
            <span className="text-[var(--text-muted)]">{PROFILE.headlineLine2}</span>
          </h1>

          <p
            data-hero-enter
            className="text-base sm:text-[17px] leading-relaxed text-[var(--text-muted)] max-w-lg mb-6"
          >
            {PROFILE.bio}
          </p>

          <div data-hero-enter className="flex flex-wrap items-center gap-3 mb-6">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[var(--btn-bg)] text-[var(--btn-fg)] active:scale-[0.98] transition-transform"
            >
              <span>View projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#lab"
              className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--border)] bg-[var(--surface-1)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-transform"
            >
              3D Playground
            </a>
            <a
              href="#contact"
              className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[var(--border)] bg-[var(--surface-1)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-transform"
            >
              Contact
            </a>
          </div>

          <div
            data-hero-enter
            className="flex flex-wrap items-center gap-5 pt-4 border-t border-[var(--border)] text-sm text-[var(--text-muted)]"
          >
            {PROFILE.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <SocialIcon id={soc.id} className="w-4 h-4" />
                <span>{soc.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Interactive Featured Work Deck (replaces duplicate bio/photo card) */}
        <SpotlightCard data-hero-enter enableTilt className="min-w-0 p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-zinc-600" />
                <span className="w-2 h-2 rounded-full bg-zinc-600/70" />
                <span className="w-2 h-2 rounded-full bg-zinc-600/40" />
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">Selected builds</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-subtle)] shrink-0">
              {projects.length} projects<span className="hidden sm:inline"> · Click to inspect</span>
            </span>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] bg-dot-grid p-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              {projects.map((proj) => {
                const isSelected = proj.id === activeProjectId;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => handleJumpProject(proj.id)}
                    className={`group relative rounded-lg overflow-hidden border text-left transition-all active:scale-[0.98] ${
                      isSelected
                        ? 'border-[var(--accent-border)] ring-1 ring-[var(--accent-border)]'
                        : 'border-[var(--border)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-[#09090b] overflow-hidden">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        fetchPriority="high"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.05]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-2.5 bottom-2 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <strong className="block text-xs font-semibold text-zinc-100 truncate">
                            {proj.title}
                          </strong>
                          <span className="block text-[10px] text-zinc-300/80 truncate">{proj.kind}</span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 shrink-0 opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {DISCIPLINES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)]/80 min-w-0"
                >
                  <div className="flex items-center gap-1.5 text-[var(--accent)] mb-0.5">
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <strong className="text-[11px] font-semibold text-[var(--text)] truncate">{item.label}</strong>
                  </div>
                  <span className="block text-[10px] text-[var(--text-subtle)] truncate">{item.detail}</span>
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
