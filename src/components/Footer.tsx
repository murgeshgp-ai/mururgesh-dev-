import { Github, Mail, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { personal } from '../data/portfolio'
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './MotionPrimitives'

const FOOTER_LINKS = [
  { label: 'About',      id: 'about' },
  { label: 'Skills',     id: 'skills' },
  { label: 'Projects',   id: 'projects' },
  { label: 'Hackathons', id: 'hackathons' },
  { label: 'Education',  id: 'education' },
  { label: 'Contact',    id: 'contact' },
]

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className="max-w-6xl mx-auto px-6 py-12"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          {/* Identity */}
          <div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-display text-lg font-bold tracking-[-0.03em] text-[var(--text)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span className="text-[var(--accent)]">M</span>urgesh
              <span className="font-mono-tech text-xs font-medium text-[var(--text-4)] ml-0.5">
                .dev
              </span>
            </button>
            <p className="mt-1.5 text-xs text-[var(--text-4)]">
              {personal.title} · {personal.college}
            </p>
          </div>

          {/* Section Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map(({ label, id }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="text-xs font-medium text-[var(--text-3)] hover:text-[var(--accent)] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Direct Links */}
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email Murgesh"
              className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[var(--text-3)] hover:text-[var(--accent)] hover:bg-[var(--surface)] border border-transparent hover:border-[var(--border)] transition-colors duration-150"
            >
              <Mail size={16} />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Murgesh on GitHub"
              className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-[var(--text-3)] hover:text-[var(--accent-2)] hover:bg-[var(--surface)] border border-transparent hover:border-[var(--border)] transition-colors duration-150"
            >
              <Github size={16} />
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg btn-secondary whitespace-nowrap"
            >
              Resume
              <ArrowUpRight
                size={13}
                className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-4)]">
          <p className="font-mono-tech">
            © {new Date().getFullYear()} {personal.name}
          </p>
          <p>{personal.location}</p>
        </div>
      </motion.div>
    </footer>
  )
}
