import { Users, MapPin, ExternalLink, Trophy } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionHeader from './SectionHeader'
import { hackathons, projects } from '../data/portfolio'

const LEVEL_CONFIG: Record<string, { color: string; bg: string; border: string; label: string }> = {
  'Inter-College': {
    color: 'var(--accent)',
    bg: 'var(--accent-dim)',
    border: 'rgba(183,243,74,0.25)',
    label: 'Inter-College',
  },
  'College': {
    color: 'var(--accent-2)',
    bg: 'var(--accent-dim2)',
    border: 'rgba(98,217,232,0.25)',
    label: 'College Level',
  },
  'National': {
    color: 'var(--amber)',
    bg: 'var(--amber-dim)',
    border: 'rgba(245,166,35,0.25)',
    label: 'National Level',
  },
}

export default function Hackathons() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>()

  return (
    <section id="hackathons" className="py-28" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="03 — Hackathons"
          title="Hackathon Experience"
          subtitle="Competitive events where I've built projects, collaborated in teams and applied technical skills under pressure."
        />

        <div ref={ref} className="relative">
          {/* Timeline spine with gradient */}
          <div
            className="absolute left-[18px] top-0 w-px hidden sm:block"
            style={{
              height: isVisible ? '100%' : '0%',
              background: 'linear-gradient(to bottom, var(--accent), var(--accent-2), transparent)',
              opacity: 0.3,
              transition: 'height 1.2s cubic-bezier(0.16,1,0.3,1) 200ms',
            }}
          />

          <div className="space-y-6">
            {hackathons.map((h, i) => {
              const cfg = LEVEL_CONFIG[h.level] ?? LEVEL_CONFIG['College']
              const linked = (h.projectIds ?? [])
                .map(pid => projects.find(p => p.id === pid))
                .filter(Boolean) as typeof projects

              return (
                <div
                  key={h.id}
                  className="relative pl-0 sm:pl-14"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateX(0)' : 'translateX(-24px)',
                    transition: `opacity 0.65s ease ${i * 120}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 120}ms`,
                  }}
                >
                  {/* Timeline node */}
                  <div
                    className="absolute left-0 top-5 hidden sm:flex items-center justify-center w-9 h-9 rounded-xl z-10 font-mono text-xs font-bold"
                    style={{
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                      color: cfg.color,
                      boxShadow: `0 0 16px ${cfg.bg}`,
                      transition: 'box-shadow 0.3s',
                    }}
                  >
                    <Trophy size={15} />
                  </div>

                  {/* Card */}
                  <div
                    className="p-6 rounded-xl"
                    style={{
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = cfg.border
                      el.style.boxShadow = `0 12px 36px var(--shadow)`
                      el.style.transform = 'translateY(-3px)'
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = 'var(--border)'
                      el.style.boxShadow = 'none'
                      el.style.transform = 'translateY(0)'
                    }}
                  >
                    {/* Header row */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span
                          className="inline-flex items-center px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest border rounded-lg mb-2"
                          style={{ background: cfg.bg, color: cfg.color, borderColor: cfg.border }}
                        >
                          {cfg.label}
                        </span>
                        <h3
                          className="font-bold text-lg leading-tight"
                          style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text)' }}
                        >
                          {h.name}
                        </h3>
                      </div>

                      {h.year && (
                        <span
                          className="text-xs font-mono px-2.5 py-1 rounded-lg border shrink-0"
                          style={{
                            color: 'var(--text-4)',
                            borderColor: 'var(--border)',
                            background: 'var(--bg-2)',
                          }}
                        >
                          {h.year}
                        </span>
                      )}
                    </div>

                    {/* Organiser */}
                    <div className="flex items-center gap-1.5 mb-3">
                      <MapPin size={12} style={{ color: 'var(--text-4)' }} />
                      <span className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>
                        {h.organiser}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-3)' }}>
                      {h.description}
                    </p>

                    {/* Footer row */}
                    <div
                      className="flex flex-wrap items-center gap-4 pt-3"
                      style={{ borderTop: '1px solid var(--border)' }}
                    >
                      {/* Role */}
                      <div className="flex items-center gap-1.5">
                        <Users size={12} style={{ color: cfg.color, opacity: 0.7 }} />
                        <span className="text-xs" style={{ color: 'var(--text-4)' }}>{h.role}</span>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {h.tags.map(tag => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md border"
                            style={{
                              color: 'var(--text-4)',
                              borderColor: 'var(--border)',
                              background: 'var(--bg-2)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Linked project buttons */}
                      {linked.length > 0 && (
                        <div className="flex flex-wrap gap-2 ml-auto">
                          {linked.map(p => (
                            <a
                              key={p.id}
                              href={p.repoUrl ?? '#'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-md border"
                              style={{
                                color: cfg.color,
                                borderColor: cfg.border,
                                background: cfg.bg,
                                transition: 'opacity 0.2s, transform 0.2s',
                              }}
                              onMouseEnter={e => {
                                const el = e.currentTarget as HTMLElement
                                el.style.opacity = '0.8'
                                el.style.transform = 'translateY(-1px)'
                              }}
                              onMouseLeave={e => {
                                const el = e.currentTarget as HTMLElement
                                el.style.opacity = '1'
                                el.style.transform = 'translateY(0)'
                              }}
                            >
                              <ExternalLink size={9} />
                              {p.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
