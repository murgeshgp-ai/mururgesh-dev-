import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, Download } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../context/ThemeContext'
import { personal } from '../data/portfolio'

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Education',  href: '#education' },
  { label: 'Contact',    href: '#contact' },
]

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeSection = useActiveSection()
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: scrolled
            ? 'color-mix(in srgb, var(--bg) 92%, transparent)'
            : 'transparent',
          borderBottom: `1px solid ${scrolled ? 'var(--border)' : 'transparent'}`,
          backdropFilter: scrolled ? 'blur(16px) saturate(1.5)' : 'none',
          transition: 'background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
        }}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="font-bold text-lg tracking-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              color: 'var(--text)',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text)')}
          >
            <span style={{ color: 'var(--accent)' }}>M</span>urgesh
            <span
              className="ml-1 text-xs font-mono font-normal"
              style={{ color: 'var(--text-4)', letterSpacing: '0.08em' }}
            >
              .dev
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center">
            {isHome && NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#', '')
              const active = activeSection === id
              return (
                <li key={label} className={active ? 'nav-item-active' : 'nav-item'}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="relative px-4 py-2 text-sm font-medium tracking-wide cursor-pointer"
                    style={{
                      color: active ? 'var(--text)' : 'var(--text-3)',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = active ? 'var(--text)' : 'var(--text-3)')}
                  >
                    {label}
                    <span className="nav-pill" />
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            {/* Resume */}
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border"
              style={{
                borderColor: 'var(--border-2)',
                color: 'var(--text-3)',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--accent)'
                el.style.color = 'var(--accent)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border-2)'
                el.style.color = 'var(--text-3)'
              }}
            >
              <Download size={12} />
              Resume
            </a>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-md cursor-pointer"
              style={{
                color: 'var(--text-3)',
                transition: 'color 0.2s, background 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.color = 'var(--accent)'
                el.style.background = 'var(--accent-dim)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.color = 'var(--text-3)'
                el.style.background = 'transparent'
              }}
            >
              {theme === 'dark'
                ? <Sun size={17} />
                : <Moon size={17} />
              }
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="md:hidden p-2 rounded-md cursor-pointer"
              style={{ color: 'var(--text-3)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-3)')}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col md:hidden"
        style={{
          background: 'var(--bg)',
          opacity: mobileOpen ? 1 : 0,
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'opacity 0.3s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1)',
          pointerEvents: mobileOpen ? 'auto' : 'none',
          paddingTop: '72px',
        }}
      >
        {/* Accent stripe top */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
        />

        <ul className="flex flex-col px-6">
          {isHome && NAV_LINKS.map(({ label, href }, i) => {
            const id = href.replace('#', '')
            const active = activeSection === id
            return (
              <li key={label} style={{ borderBottom: '1px solid var(--border)' }}>
                <button
                  onClick={() => scrollTo(href)}
                  className="w-full flex items-center gap-4 py-4 text-base font-medium cursor-pointer"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    color: active ? 'var(--accent)' : 'var(--text-2)',
                    transitionDelay: mobileOpen ? `${i * 40}ms` : '0ms',
                    transition: 'color 0.2s',
                    opacity: mobileOpen ? 1 : 0,
                    transform: mobileOpen ? 'translateX(0)' : 'translateX(16px)',
                  }}
                >
                  <span
                    className="text-xs font-mono w-6 shrink-0"
                    style={{ color: active ? 'var(--accent)' : 'var(--text-4)' }}
                  >
                    0{i + 1}
                  </span>
                  {label}
                  {active && (
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                </button>
              </li>
            )
          })}

          <li className="pt-8">
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold rounded-md"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: 'var(--accent)',
                color: 'var(--accent-dark)',
              }}
            >
              <Download size={14} />
              View Resume
            </a>
          </li>
        </ul>
      </div>
    </>
  )
}
