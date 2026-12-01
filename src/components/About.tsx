import { Code2, Brain, Lightbulb, GraduationCap, Download } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionHeader from './SectionHeader'
import { personal } from '../data/portfolio'

const TRAITS = [
  { icon: Code2,         label: 'Software Development', desc: 'Learning to build web applications with modern frameworks and tools.' },
  { icon: Brain,         label: 'Artificial Intelligence', desc: 'Exploring AI through hands-on projects using the Google Gemini API.' },
  { icon: Lightbulb,     label: 'Real-World Problems', desc: 'Interested in building practical solutions that address everyday challenges.' },
  { icon: GraduationCap, label: 'Continuous Learning', desc: 'Growing through academic coursework, personal projects and hackathons.' },
]

const FACTS = [
  ['Degree', 'B.E. CSE'],
  ['Semester', '3rd — 2028 batch'],
  ['CGPA', '8.46 / 10'],
  ['Location', 'Ranebennur, KA'],
]

export default function About() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>()

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader index="00 — About" title="Who I Am" />

        <div
          ref={ref}
          className="grid lg:grid-cols-[1fr_1fr] gap-14 items-start"
        >
          {/* Text column */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'opacity 0.65s ease, transform 0.65s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <div className="space-y-5 mb-8">
              {[
                <>I'm a third-semester Computer Science Engineering student at P.E.S. Institute of Technology and Management, currently pursuing my B.E. with a CGPA of <strong style={{ color: 'var(--text)', fontWeight: 600 }}>8.46/10</strong>.</>,
                <>My interest in technology started with wanting to understand how software works, and that curiosity has grown into building actual projects. Right now I focus on web development and exploring how AI tools like the Google Gemini API can make applications genuinely smarter.</>,
                <>Beyond coursework, I've built projects spanning plant care AI, rainwater harvesting feasibility and multilingual sentiment analysis — each one pushing me to learn something new and practical.</>,
                <>I've also participated in hackathons including the Smart India Hackathon and Code Arena 2026 at BIET, Davanagere, gaining experience working in teams under pressure.</>,
              ].map((para, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-3)' }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Quick facts grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              {FACTS.map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-lg px-4 py-3"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                >
                  <div
                    className="text-[9px] font-mono uppercase tracking-widest mb-1"
                    style={{ color: 'var(--text-4)' }}
                  >
                    {k}
                  </div>
                  <div className="text-sm font-medium" style={{ color: 'var(--text-2)' }}>
                    {v}
                  </div>
                </div>
              ))}
            </div>

            {/* Resume CTA */}
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border"
              style={{
                borderColor: 'var(--border-2)',
                color: 'var(--text-2)',
                transition: 'border-color 0.2s, color 0.2s, background 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--accent)'
                el.style.color = 'var(--accent)'
                el.style.background = 'var(--accent-dim)'
                el.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border-2)'
                el.style.color = 'var(--text-2)'
                el.style.background = 'transparent'
                el.style.transform = 'translateY(0)'
              }}
            >
              <Download size={14} />
              View Resume
            </a>
          </div>

          {/* Traits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TRAITS.map(({ icon: Icon, label, desc }, i) => (
              <div
                key={label}
                className="p-5 rounded-lg"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 80}ms, border-color 0.2s, box-shadow 0.2s`,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'rgba(183,243,74,0.3)'
                  el.style.boxShadow = '0 8px 24px var(--shadow)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--border)'
                  el.style.boxShadow = 'none'
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: 'var(--accent-dim)' }}
                >
                  <Icon size={18} style={{ color: 'var(--accent)' }} />
                </div>
                <h3
                  className="font-semibold text-sm mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text)' }}
                >
                  {label}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-3)' }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
