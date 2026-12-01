import { useEffect, useState } from 'react'
import { Github, ExternalLink, ArrowUpRight, X, Check } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { projects, type Project, type ProjectCategory } from '../data/portfolio'
import {
  EASE_OUT_EXPO,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  staggerContainer,
  scaleRevealItem,
} from './MotionPrimitives'

const FILTERS: { label: string; value: 'All' | ProjectCategory }[] = [
  { label: 'All',        value: 'All' },
  { label: 'Full-Stack', value: 'Full-Stack' },
  { label: 'AI',         value: 'AI' },
  { label: 'Web',        value: 'Web' },
]

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--surface)] border border-[var(--border-strong)] shadow-[0_32px_80px_-16px_var(--shadow)]"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Visual Banner */}
        <div className="relative aspect-[16/9] w-full bg-[var(--bg-2)] border-b border-[var(--border)] overflow-hidden">
          {!imgFailed ? (
            <img
              src={project.coverImage}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 bg-[var(--bg-2)]">
              <span className="font-display text-2xl font-bold text-[var(--text)]">
                {project.title}
              </span>
            </div>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-[#080D18]/85 text-[#F4F7FA] border border-white/15 hover:border-[#B7F34A] hover:text-[#B7F34A] inline-flex items-center justify-center transition-colors duration-150 cursor-pointer"
          >
            <X size={18} />
          </motion.button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-7">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-xs text-[var(--text-3)] mb-2">
              <span className="text-[var(--accent)]">{project.number}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category.join(' / ')}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  project.status === 'Hackathon Project'
                    ? 'text-[var(--accent-2)]'
                    : 'text-[var(--text-2)]'
                }
              >
                {project.status}
              </span>
            </div>

            <h3
              id={`modal-title-${project.id}`}
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text)]"
            >
              {project.title}
            </h3>

            {project.hackathonEvent && (
              <p className="mt-2 font-mono-tech text-xs text-[var(--accent-2)]">
                {project.hackathonEvent}
              </p>
            )}

            <p className="mt-4 text-[15px] leading-[1.72] text-[var(--text-2)]">
              {project.description}
            </p>
          </div>

          {/* Challenge & Outcome */}
          <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-[var(--border)]">
            <div>
              <h4 className="font-mono-tech text-xs text-[var(--text-4)] mb-2">
                Challenge
              </h4>
              <p className="text-sm leading-[1.7] text-[var(--text-3)]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h4 className="font-mono-tech text-xs text-[var(--accent)] mb-2">
                Outcome
              </h4>
              <p className="text-sm leading-[1.7] text-[var(--text-3)]">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="pt-6 border-t border-[var(--border)]">
            <h4 className="font-mono-tech text-xs text-[var(--text-4)] mb-4">
              Key Capabilities
            </h4>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {project.features.map(feature => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-2)] leading-snug"
                >
                  <Check
                    size={15}
                    className="text-[var(--accent)] shrink-0 mt-0.5"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack & Links */}
          <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <div className="font-mono-tech text-xs text-[var(--text-4)] mb-1.5">
                Stack
              </div>
              <p className="font-mono-tech text-xs text-[var(--text-2)] leading-relaxed">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold rounded-xl btn-primary whitespace-nowrap"
                >
                  <Github size={15} />
                  View Repository
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold rounded-xl btn-secondary-cyan whitespace-nowrap"
                >
                  <ExternalLink size={15} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project
  onSelect: (project: Project) => void
}) {
  const [imgFailed, setImgFailed] = useState(false)
  const isHackathon = project.status === 'Hackathon Project'

  return (
    <motion.article
      layout
      variants={scaleRevealItem}
      initial="hidden"
      whileInView="visible"
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      viewport={VIEWPORT_ONCE}
      className="project-card-hover group rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Cover Visual with Subtle Image Zoom */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Inspect ${project.title} details`}
        className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-2)] border-b border-[var(--border)] text-left cursor-pointer focus-visible:outline-offset-[-2px]"
      >
        {!imgFailed ? (
          <img
            src={project.coverImage}
            alt={project.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[var(--bg-2)] text-center">
            <span className="font-mono-tech text-xs text-[var(--accent)] mb-1">
              {project.number}
            </span>
            <span className="font-display text-lg font-bold text-[var(--text)]">
              {project.title}
            </span>
          </div>
        )}
        <div
          className="absolute inset-x-0 bottom-0 h-14 project-scrim pointer-events-none"
          aria-hidden="true"
        />
      </button>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex flex-col flex-1">
        {/* Clean Unboxed Metadata Line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tech text-xs text-[var(--text-4)] mb-2.5">
          <span className="text-[var(--accent)]">{project.number}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category.join(' / ')}</span>
          <span aria-hidden="true">·</span>
          <span className={isHackathon ? 'text-[var(--accent-2)]' : 'text-[var(--text-3)]'}>
            {project.status}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--text)] mb-2.5 group-hover:text-[var(--accent)] transition-colors duration-200">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left cursor-pointer"
          >
            {project.title}
          </button>
        </h3>

        <p className="text-sm leading-[1.7] text-[var(--text-3)] mb-4">
          {project.description}
        </p>

        {project.hackathonEvent && (
          <p className="font-mono-tech text-xs text-[var(--accent-2)] mb-4">
            {project.hackathonEvent}
          </p>
        )}

        {/* Unboxed Tech Stack Line */}
        <p className="font-mono-tech text-xs text-[var(--text-4)] leading-relaxed mb-6">
          {project.technologies.join(' · ')}
        </p>

        {/* Action Row */}
        <div className="mt-auto pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-150 cursor-pointer whitespace-nowrap py-1"
          >
            Case Study
            <ArrowUpRight
              size={15}
              className="transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </button>

          <div className="flex items-center gap-2">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg btn-secondary whitespace-nowrap"
              >
                <Github size={13} />
                Repository
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--text-4)]">
                <Github size={13} />
                Repository
              </span>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg btn-secondary-cyan whitespace-nowrap"
              >
                <ExternalLink size={13} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter(p => p.category.includes(activeFilter))

  const filterControls = (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)]"
    >
      {FILTERS.map(({ label, value }) => {
        const active = activeFilter === value
        return (
          <button
            key={value}
            type="button"
            onClick={() => setActiveFilter(value)}
            aria-pressed={active}
            className={`relative px-3.5 py-2 min-h-[36px] text-xs font-semibold rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
              active
                ? 'text-[var(--accent-ink)]'
                : 'text-[var(--text-3)] hover:text-[var(--text)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="project-filter-active"
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-lg bg-[var(--accent)]"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        )
      })}
    </div>
  )

  return (
    <section id="projects" className="py-24 lg:py-32 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="03. Projects"
          title="Featured Work"
          subtitle="Projects built to solve real problems and explore new technologies."
          action={filterControls}
        />

        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid md:grid-cols-2 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
