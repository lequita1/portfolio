import { useState } from 'react';
import { Check, Copy, ExternalLink, Gamepad2, Globe, MapPin, Send, Smartphone } from 'lucide-react';
import { ABOUT_TRACKS, INQUIRY_TOPICS, PROFILE } from '../models/portfolioData';
import { SpotlightCard } from '../components/SpotlightCard';
import { SocialIcon } from '../components/SocialIcon';

const TRACK_ICONS = [Globe, Gamepad2, Smartphone];

export function FooterBentoView({ copied, onCopyEmail }) {
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [note, setNote] = useState('');

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${topic}`
  )}&body=${encodeURIComponent(note.trim() || `Hi Luigi,\n\nI wanted to reach out about ${topic.toLowerCase()}.`)}`;

  return (
    <footer className="py-12 space-y-12">
      {/* About & Learning Focus — exclusive home for Luigi's portrait & personal note */}
      <section id="about" aria-label="About Luigi Quita">
        <div data-reveal className="mb-6">
          <span className="section-kicker">Background</span>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">About</h2>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            A bit about how I learn and what I’m focusing on right now.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-6 items-stretch">
          <SpotlightCard data-reveal className="min-w-0 p-5 flex flex-col sm:flex-row items-center gap-5">
            <div className="relative w-full sm:w-44 h-56 rounded-xl overflow-hidden shrink-0 border border-[var(--border-strong)] bg-[var(--surface-2)]">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.avatarAlt}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                aria-hidden="true"
              >
                <span className="block text-xs font-medium text-zinc-100">{PROFILE.brand}</span>
                <span className="inline-flex items-center gap-1 text-[10.5px] text-zinc-300/90">
                  <MapPin className="w-3 h-3" />
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4 min-w-0">
              <div className="space-y-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--surface-2)] border border-[var(--border)] text-[var(--text-muted)]">
                  {PROFILE.role}
                </span>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  I’m a student developer who learns by building. Most of what I know comes from picking an idea, running into bugs, and figuring out how to finish it.
                </p>
              </div>

              <blockquote className="p-3 rounded-r-lg border-l-2 border-[var(--accent)] bg-[var(--surface-2)]/80 space-y-1">
                <span className="block text-[11px] font-mono text-[var(--text-subtle)]">{PROFILE.noteLabel}</span>
                <p className="text-sm font-semibold tracking-tight text-[var(--text)]">
                  {PROFILE.noteText}
                </p>
              </blockquote>
            </div>
          </SpotlightCard>

          <SpotlightCard data-reveal className="min-w-0 p-5 flex flex-col justify-center gap-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold tracking-tight">What I’m working on</h3>
              <span className="font-mono text-[11px] text-[var(--text-subtle)]">3 focus areas</span>
            </div>

            <div className="space-y-2">
              {ABOUT_TRACKS.map((track, idx) => {
                const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
                return (
                  <div
                    key={track.title}
                    className="p-3 rounded-lg border border-[var(--border)] bg-[var(--surface-2)]/80 flex items-start gap-3 hover:border-[var(--border-strong)] transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <strong className="block text-xs font-semibold mb-0.5">{track.title}</strong>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{track.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* Contact & Quick Inquiry Composer */}
      <section id="contact" aria-label="Contact">
        <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="section-kicker">Get in touch</span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Contact</h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Reach out about a project, an internship, or just to connect.
            </p>
          </div>
          <span className="text-xs font-mono text-[var(--text-subtle)]">{PROFILE.location}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpotlightCard data-reveal className="min-w-0 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold tracking-tight">Email &amp; socials</h3>
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-sm">
                <a href={`mailto:${PROFILE.email}`} className="font-medium truncate hover:underline">
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] shrink-0 active:scale-95 transition-transform"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {PROFILE.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--border-strong)] text-xs flex items-center justify-between gap-2 active:scale-[0.98] transition-transform"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <SocialIcon id={soc.id} className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                    <span className="truncate">
                      <strong className="font-medium block leading-tight">{soc.label}</strong>
                      <span className="text-[11px] text-[var(--text-subtle)]">{soc.handle}</span>
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--text-subtle)] shrink-0" />
                </a>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard data-reveal className="min-w-0 p-5 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold tracking-tight">Send a message</h3>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Message topic">
                {INQUIRY_TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`px-2.5 py-1 rounded-md text-xs border transition-colors ${
                      topic === t
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text)] font-medium'
                        : 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--text-muted)]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <label htmlFor="quick-note" className="sr-only">Message note</label>
              <input
                id="quick-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What are you working on?"
                className="w-full px-3 py-2 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-xs placeholder:text-[var(--text-subtle)] outline-none focus:border-[var(--accent)]"
              />
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[var(--btn-bg)] text-[var(--btn-fg)] shrink-0 active:scale-95 transition-transform"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open mail app</span>
              </a>
            </div>
          </SpotlightCard>
        </div>
      </section>

      <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-subtle)]">
        <span>{PROFILE.brand} · {PROFILE.role}</span>
        <a href="#top" className="hover:text-[var(--text)] transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
