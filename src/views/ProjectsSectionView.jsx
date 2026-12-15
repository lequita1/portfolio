import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Layers, Sparkles } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';

export function ProjectsSectionView({
  projects,
  activeProject,
  activeIndex,
  direction = 1,
  totalProjects,
  inspectorMode,
  onSelectProject,
  onPrevProject,
  onNextProject,
  onChangeMode,
  onOpenCaseStudy,
}) {
  const stageBodyRef = useRef(null);
  const inspectorBodyRef = useRef(null);
  const didMountStage = useRef(false);
  const didMountMode = useRef(false);

  useEffect(() => {
    if (!didMountStage.current) {
      didMountStage.current = true;
      return;
    }
    if (!stageBodyRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      stageBodyRef.current,
      { x: direction * 26, opacity: 0.12, scale: 0.988 },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.42,
        ease: 'power3.out',
        overwrite: 'auto',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeProject.id, direction]);

  useEffect(() => {
    if (!didMountMode.current) {
      didMountMode.current = true;
      return;
    }
    if (!inspectorBodyRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      inspectorBodyRef.current,
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.24,
        ease: 'power2.out',
        overwrite: 'auto',
        clearProps: 'transform,opacity',
      }
    );
  }, [inspectorMode]);

  function handleStageKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onNextProject();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPrevProject();
    }
  }

  return (
    <section id="projects" aria-label="Projects" onKeyDown={handleStageKeyDown} className="py-12">
      {/* Header Row + Counter & Previous / Next Controls */}
      <div data-reveal className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <span className="section-kicker">Selected work</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Projects</h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Inspect each build up close, or switch between them below.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline font-mono text-xs text-[var(--text-subtle)] mr-1.5">
            {String(activeIndex + 1).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onPrevProject}
            aria-label="Previous project"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--surface-1)] hover:border-[var(--border-strong)] active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={onNextProject}
            aria-label="Next project"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--surface-1)] hover:border-[var(--border-strong)] active:scale-95 transition-transform"
          >
            <span>Next</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Full-Width Editorial Showcase Card */}
      <SpotlightCard data-reveal className="min-w-0 p-4 sm:p-5">
        <div
          ref={stageBodyRef}
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.24fr)_minmax(0,0.76fr)] gap-6 items-stretch"
        >
          {/* Left: Gallery Visual Stage */}
          <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] bg-dot-grid p-3 sm:p-4 flex flex-col justify-between gap-3 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--text-subtle)] px-0.5">
              <span className="truncate text-[var(--text-muted)]">{activeProject.category}</span>
              <span className="shrink-0">{activeProject.resolution}</span>
            </div>

            {activeProject.deviceType === 'phone' ? (
              <div className="py-4 sm:py-6 px-2 flex flex-col sm:flex-row items-center justify-center gap-6 my-auto">
                <div className="w-[206px] h-[338px] rounded-[30px] p-1.5 bg-gradient-to-br from-zinc-500 to-zinc-900 shadow-2xl border border-white/15 shrink-0">
                  <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-white">
                    <span
                      className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-2.5 rounded-full bg-zinc-950 z-10"
                      aria-hidden="true"
                    />
                    <img
                      key={activeProject.id}
                      src={activeProject.image}
                      alt={activeProject.imageAlt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="space-y-2.5 w-full sm:max-w-[210px]">
                  <div className="p-3 rounded-lg border border-[var(--border)] bg-[var(--surface-1)]/95">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] mb-0.5">
                      Offline storage
                    </span>
                    <strong className="block text-xs font-semibold">Saved on device</strong>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      Local SQLite tables keep records available without internet.
                    </span>
                  </div>
                  <div className="p-3 rounded-lg border border-[var(--border)] bg-[var(--surface-1)]/95">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--accent)] mb-0.5">
                      Daily care
                    </span>
                    <strong className="block text-xs font-semibold">Profiles &amp; reminders</strong>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      Track feeding times, checkups, and notes per pet.
                    </span>
                  </div>
                </div>
              </div>
            ) : activeProject.deviceType === 'widescreen' ? (
              <div className="relative rounded-lg overflow-hidden border border-[var(--border-strong)] bg-[#09090b] shadow-2xl my-auto">
                <span
                  className="pointer-events-none absolute top-2.5 left-2.5 z-10 w-3.5 h-3.5 border-t-2 border-l-2 border-white/50"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-2.5 right-2.5 z-10 w-3.5 h-3.5 border-t-2 border-r-2 border-white/50"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 w-3.5 h-3.5 border-b-2 border-l-2 border-white/50"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-2.5 right-2.5 z-10 w-3.5 h-3.5 border-b-2 border-r-2 border-white/50"
                  aria-hidden="true"
                />
                <div className="relative h-[240px] sm:h-[330px] lg:h-[365px] overflow-hidden">
                  <img
                    key={activeProject.id}
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-3.5 bottom-3 px-2.5 py-1 rounded-md bg-zinc-950/85 backdrop-blur-md border border-white/15 font-mono text-[11px] text-zinc-200">
                    {activeProject.domainLabel} · 3D World
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-lg overflow-hidden border border-[var(--border-strong)] bg-[#0c0c0f] shadow-2xl my-auto">
                <div className="h-9 px-3 bg-[var(--surface-1)] border-b border-[var(--border)] flex items-center justify-between gap-2 text-[11px] text-[var(--text-subtle)]">
                  <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-zinc-600" />
                    <span className="w-2 h-2 rounded-full bg-zinc-600/70" />
                    <span className="w-2 h-2 rounded-full bg-zinc-600/40" />
                  </span>
                  <span className="px-3 py-0.5 rounded bg-[var(--bg)] border border-[var(--border)] font-mono truncate text-[var(--text-muted)]">
                    {activeProject.domainLabel}
                  </span>
                  <span className="hidden sm:inline font-mono shrink-0 text-[10px]">{activeProject.kind}</span>
                </div>

                <div className="relative aspect-[16/9] bg-[#09090b] overflow-hidden">
                  <img
                    key={activeProject.id}
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    className="w-full h-full object-cover object-left-top"
                  />
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-3 bottom-3 px-3 py-1.5 rounded-lg bg-zinc-950/90 backdrop-blur-md border border-emerald-500/40 flex items-center gap-1.5 text-xs text-emerald-100 shadow-lg hover:border-emerald-400"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Visit live app</span>
                      <ExternalLink className="w-3 h-3 text-emerald-300" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right: Editorial Details & 3-Mode Interactive Drawer */}
          <div className="min-w-0 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)]">
                    {activeProject.kind}
                  </span>
                  <span className="text-xs text-[var(--text-subtle)]">{activeProject.tagline}</span>
                </div>

                <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-tight">
                  {activeProject.title}
                </h3>

                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {activeProject.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[11px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* 3-Tab Inspector Drawer */}
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-3.5 space-y-3">
                <div className="inline-flex gap-1 p-1 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-xs w-full sm:w-auto">
                  {[
                    { id: 'flow', label: 'Overview' },
                    { id: 'stack', label: 'Architecture' },
                    { id: 'notes', label: 'Story' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onChangeMode(m.id)}
                      className={`flex-1 sm:flex-initial px-3 py-1 rounded-md font-medium transition-colors ${
                        inspectorMode === m.id
                          ? 'bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border-strong)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div ref={inspectorBodyRef} className="min-h-[158px]">
                  {inspectorMode === 'flow' && (
                    <div className="space-y-3">
                      <ul className="space-y-1.5">
                        {activeProject.highlights.map((item) => (
                          <li key={item} className="text-xs text-[var(--text-muted)] flex items-start gap-2 leading-relaxed">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="rounded-lg bg-[var(--bg)] border border-[var(--border)] px-3 py-2 font-mono text-[11px] text-[var(--text-muted)] overflow-x-auto">
                        <span className="text-[var(--accent)] font-semibold">{activeProject.snippet.method}</span>{' '}
                        <span>{activeProject.snippet.endpoint}</span>
                        <div className="text-[var(--text-subtle)] truncate">{activeProject.snippet.params}</div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {activeProject.specs.map((sp) => (
                          <div key={sp.label} className="px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-1)]">
                            <span className="block text-[10.5px] text-[var(--text-subtle)]">{sp.label}</span>
                            <strong className="text-xs font-medium">{sp.value}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {inspectorMode === 'stack' && (
                    <div className="space-y-2.5">
                      <svg viewBox="0 0 270 152" fill="none" className="w-full h-[140px]" aria-hidden="true">
                        <rect x="8" y="4" width="254" height="30" rx="7" fill="var(--surface-1)" stroke="var(--border-strong)" />
                        <text x="135" y="23" textAnchor="middle" fill="var(--text)" fontSize="11" fontFamily="Inter, sans-serif">
                          {activeProject.flow.step1}
                        </text>

                        <path d="M135 34 V54" stroke="var(--accent)" strokeWidth="1.5" />
                        <circle cx="135" cy="36" r="2.6" fill="var(--accent)" className="pulse-dot" />

                        <rect x="20" y="54" width="230" height="32" rx="7" fill="var(--accent-soft)" stroke="var(--accent-border)" />
                        <text x="135" y="74" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
                          {activeProject.flow.step2}
                        </text>

                        <path d="M135 86 C135 100, 48 94, 48 110" stroke="var(--border-strong)" strokeWidth="1.3" />
                        <path d="M135 86 V110" stroke="var(--accent)" strokeWidth="1.4" />
                        <path d="M135 86 C135 100, 222 94, 222 110" stroke="var(--border-strong)" strokeWidth="1.3" />

                        {activeProject.flow.outputs.map((out, i) => {
                          const xPos = [8, 95, 182][i];
                          return (
                            <g key={out}>
                              <rect
                                x={xPos}
                                y="110"
                                width="80"
                                height="30"
                                rx="6"
                                fill="var(--surface-1)"
                                stroke={i === 1 ? 'var(--accent-border)' : 'var(--border)'}
                              />
                              <text x={xPos + 40} y="129" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontFamily="Inter, sans-serif">
                                {out}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                      <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                        {activeProject.story.howItsBuilt}
                      </p>
                    </div>
                  )}

                  {inspectorMode === 'notes' && (
                    <div className="space-y-2.5 py-1">
                      <div className="flex items-start gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed text-[var(--text)]">
                          {activeProject.story.ideaBehindIt}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 pt-2 border-t border-[var(--border)]">
                        <Layers className="w-3.5 h-3.5 text-[var(--text-subtle)] shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                          {activeProject.story.whatItDoes}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(activeProject.id)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium bg-[var(--btn-bg)] text-[var(--btn-fg)] active:scale-[0.98] transition-transform"
              >
                <span>Read full breakdown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs font-medium border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--border-strong)] active:scale-[0.98] transition-transform"
                >
                  <span>Live</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Bottom Horizontal Visual Project Selector Strip */}
      <div data-reveal className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
        {projects.map((proj) => {
          const isActive = proj.id === activeProject.id;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => onSelectProject(proj.id)}
              aria-pressed={isActive}
              className={`group relative overflow-hidden rounded-xl border p-3 text-left transition-all active:scale-[0.985] ${
                isActive
                  ? 'bg-[var(--surface-2)] border-[var(--accent-border)] shadow-md'
                  : 'bg-[var(--surface-1)] border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]/60'
              }`}
            >
              <span
                className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                  isActive ? 'bg-[var(--accent)] opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              />
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={proj.image}
                  alt=""
                  loading="lazy"
                  aria-hidden="true"
                  className="w-12 h-10 rounded-md object-cover object-top border border-[var(--border)] shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <strong className="text-xs sm:text-sm font-semibold tracking-tight truncate">
                      {proj.title}
                    </strong>
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity ${
                        isActive ? 'bg-[var(--accent)] opacity-100' : 'bg-[var(--text-subtle)] opacity-25'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="block text-[11px] text-[var(--text-subtle)] truncate mt-0.5">
                    {proj.kind} · {proj.stack[0]}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
