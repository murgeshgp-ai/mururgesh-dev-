import { GraduationCap, Award } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionHeader from './SectionHeader'
import { education } from '../data/portfolio'

export default function Education() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>()

  return (
    <section id="education" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader index="04 — Education" title="Academic Background" />

        <div ref={ref} className="max-w-3xl">
          <div className="relative">
            {/* Animated spine */}
            <div
              className="absolute left-5 top-10 w-px hidden sm:block"
              style={{
                height: isVisible ? 'calc(100% - 40px)' : '0%',
                background: 'linear-gradient(to bottom, var(--accent), var(--border))',
                opacity: 0.3,
                transition: 'height 1s cubic-bezier(0.16,1,0.3,1) 300ms',
              }}
            />

            <div className="space-y-5">
              {education.map((edu, i) => (
                <div
                  key={edu.id}
                  className="relative pl-0 sm:pl-16"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                    transition: `opacity 0.65s ease ${i * 130}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${i * 130}ms`,
                  }}
                >
                  {/* Node */}
                  <div
                    className="absolute left-0 top-5 hidden sm:flex items-center justify-center w-11 h-11 rounded-xl border"
                    style={
                      edu.current
                        ? {
                            background: 'var(--accent-dim)',
                            borderColor: 'rgba(183,243,74,0.35)',
                            color: 'var(--accent)',
                            boxShadow: '0 0 20px var(--accent-glow)',
                          }
                        : {
                            background: 'var(--surface)',
                            borderColor: 'var(--border-2)',
                            color: 'var(--text-4)',
                          }
                    }
                  >
                    {edu.current ? <GraduationCap size={18} /> : <Award size={16} />}
                  </div>

                  {/* Card */}
                  <div
                    className="p-6 rounded-xl"
                    style={{
                      border: `1px solid ${edu.current ? 'rgba(183,243,74,0.2)' : 'var(--border)'}`,
                      background: 'var(--surface)',
                      transition: 'border-color 0.25s, box-shadow 0.25s',
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = edu.current ? 'rgba(183,243,74,0.4)' : 'var(--border-2)'
                      el.style.boxShadow = '0 8px 32px var(--shadow)'
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLElement
                      el.style.borderColor = edu.current ? 'rgba(183,243,74,0.2)' : 'var(--border)'
                      el.style.boxShadow = 'none'
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        {edu.current && (
                          <div className="flex items-center gap-1.5 mb-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{
                                background: 'var(--accent)',
                                animation: 'pulse-ring 2.5s ease-in-out infinite',
                                boxShadow: '0 0 6px var(--accent)',
                              }}
                            />
                            <span
                              className="text-[10px] font-mono uppercase tracking-widest"
                              style={{ color: 'var(--accent)', opacity: 0.8 }}
                            >
                              Currently Enrolled
                            </span>
                          </div>
                        )}
                        <h3
                          className="font-bold text-base mb-1"
                          style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text)' }}
                        >
                          {edu.degree}
                        </h3>
                        {edu.institution && (
                          <p className="text-sm" style={{ color: 'var(--text-3)' }}>
                            {edu.institution}
                          </p>
                        )}
                      </div>

                      {/* Score */}
                      <div className="text-right shrink-0">
                        <div
                          className="text-2xl font-bold leading-tight"
                          style={{
                            fontFamily: "'Space Grotesk', sans-serif",
                            color: edu.current ? 'var(--accent)' : 'var(--text-2)',
                          }}
                        >
                          {edu.score}
                        </div>
                        <div
                          className="text-[10px] font-mono uppercase tracking-widest mt-0.5"
                          style={{ color: 'var(--text-4)' }}
                        >
                          {edu.scoreLabel}
                        </div>
                      </div>
                    </div>

                    {edu.period && (
                      <div
                        className="mt-3 pt-3"
                        style={{ borderTop: '1px solid var(--border)' }}
                      >
                        <span className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>
                          {edu.period}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
