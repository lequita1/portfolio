import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ExternalLink, X } from 'lucide-react';

export function CaseStudyModal({ project, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    if (panelRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        panelRef.current,
        { y: 12, scale: 0.97, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.24, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--surface-1)] text-[var(--text)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-md">
          <div>
            <span className="text-xs text-[var(--text-subtle)] block">{project.kind}</span>
            <h2 id="modal-project-title" className="text-lg font-semibold tracking-tight">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-9 h-9 rounded-lg flex items-center justify-center border border-[var(--border)] hover:border-[var(--border-strong)] active:scale-95 transition-transform"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-black/30">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full max-h-[380px] object-contain mx-auto"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl font-semibold tracking-tight">{project.tagline}</p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-muted)]"
                >
                  {tech}
                </span>
              ))}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md text-xs font-semibold bg-[var(--btn-bg)] text-[var(--btn-fg)] active:scale-95 transition-transform"
                >
                  Visit live <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-[var(--border)]">
            <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-2)]">
              <h3 className="text-xs font-semibold text-[var(--text)] mb-2">What it does</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{project.story.whatItDoes}</p>
            </div>
            <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-2)]">
              <h3 className="text-xs font-semibold text-[var(--text)] mb-2">How it’s built</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{project.story.howItsBuilt}</p>
            </div>
            <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-2)]">
              <h3 className="text-xs font-semibold text-[var(--text)] mb-2">Why I made it</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{project.story.ideaBehindIt}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
