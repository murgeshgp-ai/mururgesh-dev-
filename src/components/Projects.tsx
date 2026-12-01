import { useState } from 'react'
import { Github, ExternalLink, Zap, Clock } from 'lucide-react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import SectionHeader from './SectionHeader'
import { projects, type Project, type ProjectCategory } from '../data/portfolio'

const FILTERS: { label: string; value: 'All' | ProjectCategory }[] = [
  { label: 'All',        value: 'All'        },
  { label: 'Full-Stack', value: 'Full-Stack'  },
  { label: 'AI',         value: 'AI'          },
  { label: 'Web',        value: 'Web'         },
]

function StatusBadge({ status }: { status: Project['status'] }) {
  const isHackathon = status === 'Hackathon Project'
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wide border"
      style={
        isHackathon
          ? { background: 'rgba(245,166,35,0.12)', color: 'var(--amber)', borderColor: 'rgba(245,166,35,0.25)' }
          : { background: 'var(--accent-dim2)', color: 'var(--accent-2)', borderColor: 'rgba(98,217,232,0.25)' }
      }
    >
      {isHackathon ? <Zap size={9} /> : <Clock size={9} />}
      {status}
    </span>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.06 })

  return (
    <div
      ref={ref}
      className="card-hover group overflow-hidden rounded-xl"
      style={{
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(28px)',
        transitionDelay: `${index * 90}ms`,
        transition: `opacity 0.6s ease ${index * 90}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 90}ms`,
      }}
      onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(183,243,74,0.3)')}
      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
    >
      {/* Cover image */}
      <div className="relative h-48 overflow-hidden shimmer-hover" style={{ background: 'var(--bg-3)' }}>
        <img
          src={project.coverImage}
          alt={project.imageAlt}
          className="w-full h-full object-cover"
          loading="lazy"
          style={{ transition: 'transform 0.6s cubic-bezier(0.16,1,0.3,1)' }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        />

        {/* Gradient bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: 'linear-gradient(to top, var(--surface), transparent)' }}
        />

        {/* Number watermark */}
        <div
          className="absolute top-3 left-4 font-mono font-bold leading-none select-none"
          style={{
            fontSize: '3rem',
            color: 'var(--accent)',
            opacity: 0.1,
            transition: 'opacity 0.3s',
          }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = '0.2')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = '0.1')}
        >
          {project.number}
        </div>

        {/* Status badge */}
        <div className="absolute top-3 right-3">
          <StatusBadge status={project.status} />
        </div>

        {/* Hackathon label */}
        {project.hackathonEvent && (
          <div
            className="absolute bottom-3 left-3 px-2 py-0.5 text-[9px] font-mono rounded-md"
            style={{
              background: 'rgba(8,13,24,0.8)',
              color: 'var(--accent)',
              border: '1px solid rgba(183,243,74,0.2)',
              backdropFilter: 'blur(4px)',
            }}
          >
            {project.hackathonEvent}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Meta row */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono" style={{ color: 'var(--text-4)' }}>{project.number}</span>
          <span style={{ color: 'var(--text-4)', fontSize: '10px' }}>·</span>
          <span className="text-[10px] font-mono" style={{ color: 'var(--text-4)' }}>
            {project.category.join(' / ')}
          </span>
        </div>

        <h3
          className="font-bold text-base leading-tight mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text)' }}
        >
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-3)' }}>
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map(tech => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[10px] font-mono rounded-md border"
              style={{
                background: 'var(--bg-2)',
                color: 'var(--text-4)',
                borderColor: 'var(--border)',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(183,243,74,0.3)'
                el.style.color = 'var(--accent)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border)'
                el.style.color = 'var(--text-4)'
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div
          className="flex gap-2 pt-3"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border"
              style={{ borderColor: 'var(--border-2)', color: 'var(--text-3)', transition: 'all 0.2s' }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--accent)'
                el.style.color = 'var(--accent)'
                el.style.background = 'var(--accent-dim)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border-2)'
                el.style.color = 'var(--text-3)'
                el.style.background = 'transparent'
              }}
            >
              <Github size={12} />
              Repository
            </a>
          ) : (
            <span
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border cursor-not-allowed"
              style={{ borderColor: 'var(--border)', color: 'var(--text-4)' }}
            >
              <Github size={12} />
              Repository
            </span>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border"
              style={{ borderColor: 'var(--border-2)', color: 'var(--text-3)', transition: 'all 0.2s' }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--accent-2)'
                el.style.color = 'var(--accent-2)'
                el.style.background = 'var(--accent-dim2)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border-2)'
                el.style.color = 'var(--text-3)'
                el.style.background = 'transparent'
              }}
            >
              <ExternalLink size={12} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>()
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category.includes(activeFilter))

  return (
    <section id="projects" className="py-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="02 — Projects"
          title="Featured Work"
          subtitle="Projects built to solve real problems and explore new technologies."
        />

        {/* Filter bar */}
        <div
          ref={ref}
          className="flex flex-wrap gap-2 mb-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.5s ease, transform 0.5s ease',
          }}
        >
          {FILTERS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActiveFilter(value)}
              className="px-4 py-1.5 text-xs font-mono rounded-lg border cursor-pointer"
              style={{
                transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
                ...(activeFilter === value
                  ? {
                      background: 'var(--accent)',
                      color: 'var(--accent-dark)',
                      borderColor: 'var(--accent)',
                      boxShadow: '0 2px 12px var(--accent-glow)',
                    }
                  : {
                      background: 'transparent',
                      color: 'var(--text-3)',
                      borderColor: 'var(--border-2)',
                    }
                ),
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
