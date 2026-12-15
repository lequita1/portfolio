import { RotateCcw } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';

export function LabAndPillarsView({ lab }) {
  const activeShapeLabel = lab.shapes.find((s) => s.id === lab.shape)?.label || lab.shape;

  return (
    <section id="lab" aria-label="3D Playground" className="py-12">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="section-kicker">Interactive 3D</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">3D Playground</h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            A small 3D experiment made with Three.js and cannon-es. Drag to rotate, switch shapes, or turn gravity on.
          </p>
        </div>

        <div className="inline-flex gap-1 p-1 rounded-lg bg-[var(--surface-1)] border border-[var(--border)] text-xs" role="group" aria-label="3D mesh shape">
          {lab.shapes.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => lab.setShape(s.id)}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                lab.shape === s.id
                  ? 'bg-[var(--surface-2)] text-[var(--text)] font-medium border border-[var(--border-strong)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <SpotlightCard data-reveal className="min-w-0 p-4">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_240px] gap-4 items-center">
          <div className="relative h-[280px] rounded-lg bg-[#09090b] border border-[var(--border)] overflow-hidden">
            <span className="pointer-events-none absolute top-3 left-3.5 z-10 font-mono text-[11px] text-zinc-400">
              Drag to rotate · {activeShapeLabel}
            </span>
            <canvas
              ref={lab.canvasRef}
              className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
              aria-label="Interactive 3D mesh and orbiting physics spheres"
            />
            <span className="pointer-events-none absolute bottom-3 right-3.5 z-10 font-mono text-[11px] text-zinc-400">
              {lab.gravityOn ? 'Gravity on' : 'Floating orbit'}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={lab.toggleWireframe}
              className={`px-3.5 py-2.5 rounded-lg border text-xs flex items-center justify-between active:scale-[0.98] transition-transform ${
                lab.wireframe
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text)]'
                  : 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--text-muted)]'
              }`}
            >
              <span>Wireframe</span>
              <strong className="font-mono">{lab.wireframe ? 'ON' : 'OFF'}</strong>
            </button>

            <button
              type="button"
              onClick={lab.cycleParticles}
              className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--border-strong)] text-xs flex items-center justify-between active:scale-[0.98] transition-transform"
            >
              <span>Particles</span>
              <strong className="font-mono">{lab.particleCount}</strong>
            </button>

            <button
              type="button"
              onClick={lab.toggleGravity}
              className={`px-3.5 py-2.5 rounded-lg border text-xs flex items-center justify-between active:scale-[0.98] transition-transform ${
                lab.gravityOn
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text)]'
                  : 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--text-muted)]'
              }`}
            >
              <span>Gravity</span>
              <strong className="font-mono">{lab.gravityOn ? 'ON' : 'OFF'}</strong>
            </button>

            <button
              type="button"
              onClick={lab.resetCamera}
              className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--border-strong)] text-xs flex items-center justify-between active:scale-[0.98] transition-transform"
            >
              <span>Reset view</span>
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
