import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../context/ThemeContext'
import { personal } from '../data/portfolio'
import { EASE_OUT_EXPO, SPRING_SNAPPY } from './MotionPrimitives'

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
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const scrollTo = (href: string) => {
    setMobileOpen(false)
    document
      .getElementById(href.replace('#', ''))
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-250 ${
          scrolled
            ? 'bg-[var(--nav-bg)] border-b border-[var(--border)] backdrop-blur-xl'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-lg font-bold tracking-[-0.03em] text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="text-[var(--accent)]">M</span>urgesh
            <span className="font-mono-tech text-xs font-medium text-[var(--text-4)] ml-0.5">
              .dev
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links with Gliding Active Underline */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {isHome &&
              NAV_LINKS.map(({ label, href }) => {
                const id = href.replace('#', '')
                const active = activeSection === id
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => scrollTo(href)}
                    className={`relative py-1 text-sm font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[var(--text)]'
                        : 'nav-hover-line text-[var(--text-3)] hover:text-[var(--text)]'
                    }`}
                  >
                    {label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={SPRING_SNAPPY}
                        className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                      />
                    )}
                  </button>
                )
              })}
          </nav>

          {/* Zone 3: Animated Theme Toggle + Resume Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              type="button"
              onClick={toggleTheme}
              whileTap={{ scale: 0.92 }}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[var(--text-3)] hover:text-[var(--accent)] hover:bg-[var(--surface)] border border-transparent hover:border-[var(--border)] transition-colors duration-150 cursor-pointer overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="inline-flex items-center justify-center"
                >
                  {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg btn-secondary whitespace-nowrap shrink-0"
            >
              Resume
              <ArrowUpRight
                size={14}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen(o => !o)}
              className="md:hidden w-10 h-10 rounded-lg inline-flex items-center justify-center text-[var(--text-2)] hover:text-[var(--accent)] hover:bg-[var(--surface)] border border-[var(--border)] transition-colors duration-150 cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-40 md:hidden bg-[var(--bg)] pt-20 px-6 pb-8 flex flex-col justify-between"
          >
            <nav
              aria-label="Mobile navigation"
              className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]"
            >
              {isHome &&
                NAV_LINKS.map(({ label, href }, i) => {
                  const id = href.replace('#', '')
                  const active = activeSection === id
                  return (
                    <motion.button
                      key={label}
                      type="button"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.04 + i * 0.035, ease: EASE_OUT_EXPO }}
                      onClick={() => scrollTo(href)}
                      className={`w-full flex items-center justify-between py-4 text-left font-display text-lg font-medium transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-2)] hover:text-[var(--text)]'
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono-tech text-xs text-[var(--text-4)]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {label}
                      </span>
                      {active && (
                        <span className="font-mono-tech text-xs text-[var(--accent)]">
                          Current
                        </span>
                      )}
                    </motion.button>
                  )
                })}
            </nav>

            <div className="pt-6 space-y-4">
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl btn-primary"
              >
                View Resume
                <ArrowUpRight size={15} />
              </a>
              <p className="text-center font-mono-tech text-xs text-[var(--text-4)]">
                {personal.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
