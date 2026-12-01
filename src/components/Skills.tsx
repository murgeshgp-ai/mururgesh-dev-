import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionHeader from './SectionHeader'
import { skills } from '../data/portfolio'

export default function Skills() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>()

  return (
    <section id="skills" className="py-28" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="01 — Skills"
          title="Technical Skills"
          subtitle="Technologies and tools I work with across my projects."
        />

        <div ref={ref} className="space-y-10">
          {skills.map((group, gi) => (
            <div
              key={group.category}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.6s ease ${gi * 80}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${gi * 80}ms`,
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="text-xs font-mono tracking-widest uppercase"
                  style={{ color: 'var(--accent)', opacity: 0.6 }}
                >
                  {String(gi + 1).padStart(2, '0')}
                </span>
                <span
                  className="text-sm font-bold tracking-wide"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text-2)' }}
                >
                  {group.category}
                </span>
                <span className="flex-1 h-px" style={{ background: 'var(--border)' }} />
              </div>

              {/* Chips */}
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, si) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg cursor-default"
                    style={{
                      border: '1px solid var(--border)',
                      background: 'var(--surface)',
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.95)',
                      transition: `opacity 0.5s ease ${gi * 80 + si * 40}ms, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) ${gi * 80 + si * 40}ms, border-color 0.2s, background 0.2s, box-shadow 0.2s`,
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = 'var(--accent)'
                      el.style.background = 'var(--surface-2)'
                      el.style.boxShadow = '0 4px 16px var(--accent-glow)'
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = 'var(--border)'
                      el.style.background = 'var(--surface)'
                      el.style.boxShadow = 'none'
                    }}
                  >
                    <div
                      className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-[9px] font-mono font-bold"
                      style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}
                    >
                      {skill.slice(0, 2).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-2)' }}>
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
