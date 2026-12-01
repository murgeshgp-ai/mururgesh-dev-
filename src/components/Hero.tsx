import { useEffect, useState } from 'react'
import { Github, Mail, ArrowDown, Download, ExternalLink, MapPin } from 'lucide-react'
import { personal } from '../data/portfolio'
import { useReducedMotion } from '../hooks/useReducedMotion'

// Floating decorative code snippets
const DECOS = [
  { text: 'const ai = new GeminiAI()', top: '14%', left: '62%' },
  { text: 'npm run dev',               top: '72%', left: '64%' },
  { text: '<React.StrictMode>',        top: '32%', left: '58%' },
  { text: 'git commit -m "feat"',      top: '82%', left: '8%'  },
  { text: 'export default App',        top: '20%', left: '4%'  },
]

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60)
    return () => clearTimeout(t)
  }, [])

  const vis = (delay: number) => ({
    opacity: mounted || reduced ? 1 : 0,
    transform: mounted || reduced ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.65s ease ${delay}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  })

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden dot-grid"
    >
      {/* Radial ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 30%, var(--accent-glow) 0%, transparent 65%)',
        }}
      />

      {/* Secondary glow — cyan */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          top: '20%',
          right: '-5%',
          background: 'radial-gradient(circle, var(--accent-dim2) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Floating code decoratives */}
      {!reduced && DECOS.map((d, i) => (
        <div
          key={i}
          className={`hero-deco ${i % 2 === 0 ? 'animate-float' : 'animate-float-delayed'}`}
          style={{ top: d.top, left: d.left, opacity: mounted ? 0.14 : 0, transition: `opacity 1s ease ${300 + i * 150}ms` }}
        >
          {d.text}
        </div>
      ))}

      <div className="max-w-6xl mx-auto px-6 py-28 w-full relative z-10">
        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-center">

          {/* ── Left ── */}
          <div>
            {/* Status pill */}
            <div
              style={{
                ...vis(0),
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '28px',
                padding: '6px 14px',
                borderRadius: '100px',
                border: '1px solid var(--border-2)',
                fontSize: '11px',
                fontFamily: 'monospace',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-3)',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  boxShadow: '0 0 6px var(--accent)',
                  animation: reduced ? 'none' : 'pulse-ring 2.5s ease-in-out infinite',
                }}
              />
              CSE Student &middot; 3rd Semester
            </div>

            {/* Name — word-by-word stagger */}
            <h1
              className="font-bold leading-[0.95] tracking-tight mb-5"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 'clamp(2.8rem, 7vw, 4.5rem)',
              }}
            >
              {['Murgesh', 'Pasarada'].map((word, wi) => (
                <span
                  key={word}
                  className="block"
                  style={{
                    color: 'var(--text)',
                    opacity: mounted || reduced ? 1 : 0,
                    transform: mounted || reduced ? 'translateY(0)' : 'translateY(28px)',
                    transition: `opacity 0.65s ease ${100 + wi * 80}ms, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${100 + wi * 80}ms`,
                  }}
                >
                  {word}
                </span>
              ))}
            </h1>

            {/* Tagline with accent words */}
            <p
              style={{
                ...vis(260),
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '1.1rem',
                fontWeight: 600,
                lineHeight: 1.4,
                marginBottom: '16px',
                maxWidth: '480px',
              }}
            >
              <span style={{ color: 'var(--accent)' }}>Building Ideas.</span>
              {' '}
              <span style={{ color: 'var(--accent-2)' }}>Exploring AI.</span>
              {' '}
              <span style={{ color: 'var(--text-2)' }}>Creating Solutions.</span>
            </p>

            {/* Description */}
            <p
              style={{ ...vis(320), color: 'var(--text-3)', lineHeight: 1.7, maxWidth: '440px', marginBottom: '36px', fontSize: '0.95rem' }}
            >
              {personal.heroDescription}
            </p>

            {/* CTAs */}
            <div style={{ ...vis(400), display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '36px' }}>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-bold rounded-lg"
                style={{
                  background: 'var(--accent)',
                  color: 'var(--accent-dark)',
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: '0 4px 20px var(--accent-glow)',
                  transition: 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s, filter 0.2s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(-2px)'
                  el.style.boxShadow = '0 8px 28px var(--accent-glow)'
                  el.style.filter = 'brightness(1.08)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = '0 4px 20px var(--accent-glow)'
                  el.style.filter = 'brightness(1)'
                }}
              >
                View Projects
                <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg border"
                style={{
                  borderColor: 'var(--border-2)',
                  color: 'var(--text-2)',
                  transition: 'border-color 0.2s, color 0.2s, transform 0.2s, background 0.2s',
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
                Resume
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-lg border"
                style={{
                  borderColor: 'var(--border-2)',
                  color: 'var(--text-2)',
                  transition: 'border-color 0.2s, color 0.2s, transform 0.2s, background 0.2s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = 'var(--accent-2)'
                  el.style.color = 'var(--accent-2)'
                  el.style.background = 'var(--accent-dim2)'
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
                <Github size={14} />
                GitHub
              </a>
            </div>

            {/* Meta row */}
            <div style={{ ...vis(480), display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono"
                style={{ color: 'var(--text-4)', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-3)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-4)')}
              >
                <Mail size={12} />
                {personal.email}
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono" style={{ color: 'var(--text-4)' }}>
                <MapPin size={12} />
                {personal.location}
              </span>
            </div>
          </div>

          {/* ── Right: photo ── */}
          <div style={vis(180)} className="hidden lg:flex flex-col items-center">
            <div className="relative">
              {/* Rotating gradient ring */}
              {!reduced && (
                <div
                  className="absolute animate-spin-slow pointer-events-none"
                  style={{
                    inset: '-3px',
                    borderRadius: '20px',
                    background: `conic-gradient(var(--accent) 0deg 80deg, var(--accent-2) 80deg 160deg, transparent 160deg 360deg)`,
                    opacity: 0.3,
                    zIndex: 0,
                  }}
                />
              )}

              {/* Photo frame */}
              <div
                className="relative w-72 h-80 rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid var(--border-2)',
                  background: 'var(--surface)',
                  zIndex: 1,
                  boxShadow: '0 24px 64px var(--shadow)',
                }}
              >
                <img
                  src={personal.profilePhoto}
                  alt={personal.name}
                  className="w-full h-full object-cover object-top"
                  style={{ transition: 'transform 0.5s ease' }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  onError={e => {
                    const el = e.currentTarget as HTMLImageElement
                    el.style.display = 'none'
                    const p = el.parentElement
                    if (p) {
                      p.innerHTML += `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px"><div style="width:76px;height:76px;border-radius:50%;background:var(--accent-dim);display:flex;align-items:center;justify-content:center;font-size:1.8rem;font-weight:700;color:var(--accent);font-family:'Space Grotesk',sans-serif">MP</div><p style="font-size:0.65rem;color:var(--text-4);font-family:monospace;text-align:center;padding:0 1.5rem;line-height:1.5">Place photo at<br/>public/images/murgesh-profile.png</p></div>`
                    }
                  }}
                />

                {/* Bottom gradient */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, var(--surface) 0%, transparent 100%)' }}
                />

                {/* GitHub handle tag */}
                <div className="absolute bottom-4 left-4">
                  <span
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md"
                    style={{
                      background: 'var(--accent-dim)',
                      color: 'var(--accent)',
                      border: '1px solid rgba(183,243,74,0.2)',
                    }}
                  >
                    @{personal.githubHandle}
                  </span>
                </div>
              </div>

              {/* CGPA chip */}
              <div
                className="absolute -left-12 bottom-20 text-center rounded-xl"
                style={{
                  padding: '10px 14px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border-2)',
                  boxShadow: '0 8px 24px var(--shadow)',
                  minWidth: '76px',
                  zIndex: 2,
                }}
              >
                <div
                  className="text-xl font-bold leading-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--accent)' }}
                >
                  {personal.cgpa}
                </div>
                <div className="text-[9px] font-mono uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-4)' }}>
                  CGPA
                </div>
              </div>

              {/* Projects chip */}
              <div
                className="absolute -right-12 top-12 text-center rounded-xl"
                style={{
                  padding: '10px 14px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border-2)',
                  boxShadow: '0 8px 24px var(--shadow)',
                  minWidth: '76px',
                  zIndex: 2,
                }}
              >
                <div
                  className="text-xl font-bold leading-tight"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--accent-2)' }}
                >
                  4
                </div>
                <div className="text-[9px] font-mono uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-4)' }}>
                  Projects
                </div>
              </div>
            </div>

            <p
              className="mt-10 text-xs font-mono text-center leading-relaxed max-w-[220px]"
              style={{ color: 'var(--text-4)' }}
            >
              {personal.college}
            </p>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: 'var(--text-4)', opacity: mounted ? 1 : 0, transition: 'opacity 0.6s ease 800ms' }}
      >
        <span className="text-[9px] font-mono tracking-[0.3em] uppercase">scroll</span>
        <div className="animate-bounce-subtle">
          <ArrowDown size={13} />
        </div>
      </div>
    </section>
  )
}
