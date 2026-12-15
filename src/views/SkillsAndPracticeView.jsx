import { useMemo, useState } from 'react';
import { Code2, Layers, Rocket } from 'lucide-react';
import { ENGINEERING_PRACTICES, SKILL_CATEGORIES, SKILLS } from '../models/portfolioData';
import { SpotlightCard } from '../components/SpotlightCard';
import { TechIcon } from '../components/TechIcon';

function PracticeIcon({ id }) {
  if (id === 'separation') return <Layers className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />;
  if (id === 'usable') return <Code2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />;
  return <Rocket className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />;
}

export function SkillsAndPracticeView() {
  const [category, setCategory] = useState('All');

  const visibleSkills = useMemo(() => {
    if (category === 'All') return SKILLS;
    return SKILLS.filter((s) => s.group === category);
  }, [category]);

  return (
    <section id="skills" aria-label="Skills and how I work" className="py-12">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="section-kicker">Toolkit</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Skills</h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Languages and tools I’ve used across projects.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-[var(--surface-1)] border border-[var(--border)] text-xs" role="group" aria-label="Filter skills">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                category === cat
                  ? 'bg-[var(--surface-2)] text-[var(--text)] font-medium border border-[var(--border-strong)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] gap-6 items-start">
        {/* Skills Grid */}
        <div data-stagger-group className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {visibleSkills.map((skill) => (
            <SpotlightCard
              key={skill.id}
              data-stagger-item
              className="p-4 flex flex-col items-center justify-center gap-2.5 text-center hover:-translate-y-0.5 transition-transform"
            >
              <span className="text-[var(--accent)]">
                <TechIcon id={skill.id} />
              </span>
              <strong className="text-sm font-medium tracking-tight">{skill.name}</strong>
            </SpotlightCard>
          ))}
        </div>

        {/* How I work */}
        <SpotlightCard data-reveal className="min-w-0 p-4 space-y-3">
          <h3 className="text-sm font-semibold tracking-tight">How I work</h3>
          <div className="divide-y divide-[var(--border)]">
            {ENGINEERING_PRACTICES.map((item) => (
              <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                <PracticeIcon id={item.id} />
                <div>
                  <strong className="block text-xs font-semibold mb-0.5">{item.title}</strong>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
