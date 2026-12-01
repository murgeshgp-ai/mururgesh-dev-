import { Github, Mail, ArrowUp, Heart } from 'lucide-react'
import { personal } from '../data/portfolio'

const SOCIAL = [
  { icon: Mail,   href: `mailto:${personal.email}`, label: 'Email',  accent: 'var(--accent)' },
  { icon: Github, href: personal.github, label: 'GitHub', accent: 'var(--accent-2)', external: true },
]

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
      {/* Top accent stripe */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, var(--accent), var(--accent-2), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div>
            <span
              className="font-bold text-base tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text)' }}
            >
              <span style={{ color: 'var(--accent)' }}>M</span>urgesh
              <span style={{ color: 'var(--text-4)', fontSize: '0.75rem', fontFamily: 'monospace', marginLeft: '2px' }}>.dev</span>
            </span>
            <p className="text-xs font-mono mt-1" style={{ color: 'var(--text-4)' }}>
              {personal.title}
            </p>
          </div>

          {/* Nav */}
          <nav className="flex gap-5">
            {['About', 'Projects', 'Contact'].map(item => (
              <button
                key={item}
                onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                className="text-xs font-mono cursor-pointer"
                style={{ color: 'var(--text-4)', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-4)')}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-1">
            {SOCIAL.map(({ icon: Icon, href, label, accent, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="p-2 rounded-lg"
                aria-label={label}
                style={{ color: 'var(--text-4)', transition: 'color 0.2s, background 0.2s, transform 0.2s' }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = accent
                  el.style.background = 'var(--accent-dim)'
                  el.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = 'var(--text-4)'
                  el.style.background = 'transparent'
                  el.style.transform = 'translateY(0)'
                }}
              >
                <Icon size={16} />
              </a>
            ))}
            <div className="w-px h-5 mx-1" style={{ background: 'var(--border)' }} />
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-2 rounded-lg cursor-pointer"
              aria-label="Back to top"
              style={{ color: 'var(--text-4)', transition: 'color 0.2s, background 0.2s, transform 0.2s' }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.color = 'var(--accent)'
                el.style.background = 'var(--accent-dim)'
                el.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.color = 'var(--text-4)'
                el.style.background = 'transparent'
                el.style.transform = 'translateY(0)'
              }}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p className="text-xs font-mono" style={{ color: 'var(--text-4)' }}>
            © {new Date().getFullYear()} Murgesh Girish Pasarada · Built with React, Vite &amp; Tailwind CSS
          </p>
          <p className="text-xs font-mono flex items-center gap-1" style={{ color: 'var(--text-4)' }}>
            Made with <Heart size={10} style={{ color: 'var(--accent)', fill: 'currentColor' }} /> in Ranebennur, KA
          </p>
        </div>
      </div>
    </footer>
  )
}
