import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion as useFramerReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import SectionHeader from './SectionHeader'
import { skills, type SkillCategory } from '../data/portfolio'
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './MotionPrimitives'

/* ════════════════════════════════════════════════════
   RECOGNISABLE TECHNOLOGY VECTOR LOGOS
   ════════════════════════════════════════════════════ */

function TechLogo({ name, className = 'w-6 h-6' }: { name: string; className?: string }) {
  switch (name) {
    case 'C':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.25L20.5 7.15V16.85L12 21.75L3.5 16.85V7.15L12 2.25Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 9.55A4.1 4.1 0 1 0 15.4 14.45"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'Python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.8 3.2C8.9 3.2 8.7 4.4 8.7 5.8V7.6H12.2V8.4H7.2C5.5 8.4 4.1 9.6 4.1 12C4.1 14.4 5.4 15.6 7 15.6H8.3V13.9C8.3 12.2 9.6 10.9 11.4 10.9H14.6C15.9 10.9 16.9 9.9 16.9 8.6V5.8C16.9 4.3 15.6 3.2 11.8 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 20.8C15.1 20.8 15.3 19.6 15.3 18.2V16.4H11.8V15.6H16.8C18.5 15.6 19.9 14.4 19.9 12C19.9 9.6 18.6 8.4 17 8.4H15.7V10.1C15.7 11.8 14.4 13.1 12.6 13.1H9.4C8.1 13.1 7.1 14.1 7.1 15.4V18.2C7.1 19.7 8.4 20.8 12.2 20.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            opacity="0.78"
          />
          <circle cx="10.2" cy="5.6" r="0.9" fill="currentColor" />
          <circle cx="13.8" cy="18.4" r="0.9" fill="currentColor" />
        </svg>
      )

    case 'HTML':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 3.5H19.8L18.4 18.7L12 20.6L5.6 18.7L4.2 3.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 7.6H8.3L8.7 11.5H15.3L14.8 15.7L12 16.6L9.2 15.7L9 13.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'CSS':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 3.5H19.8L18.4 18.7L12 20.6L5.6 18.7L4.2 3.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M8.1 7.7H15.9L15.4 11.5H9.4M15.4 11.5L14.9 15.7L12 16.6L9.1 15.7L8.9 13.8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.2 17.7L8.6 4.2C8.7 3.6 9.5 3.5 9.8 4L12.5 9.1L15.5 6.4C15.9 6 16.6 6.2 16.7 6.8L18.5 17.7L12.3 21.1C12.1 21.2 11.9 21.2 11.7 21.1L6.2 17.7Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M6.4 17.5L15.8 7.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.75"
          />
        </svg>
      )

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="12"
            y="2.4"
            width="13.5"
            height="13.5"
            rx="2.2"
            transform="rotate(45 12 2.4)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M9.7 7.1L12.1 9.5M12.1 9.5V15.3M12.1 9.5L14.9 12.3"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          <circle cx="12.1" cy="9.5" r="1.4" fill="currentColor" />
          <circle cx="12.1" cy="15.5" r="1.4" fill="currentColor" />
          <circle cx="15.1" cy="12.5" r="1.4" fill="currentColor" />
        </svg>
      )

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9.4 19.3C5.2 20.6 5.2 17.2 3.5 16.7M14.6 20.8V17.4C14.6 16.4 14.3 15.7 13.7 15.3C16.5 15 19.4 13.9 19.4 9.2C19.4 7.9 18.9 6.8 18.1 5.9C18.3 5.4 18.6 4.1 17.9 2.7C17.9 2.7 16.9 2.4 14.6 3.9C13.6 3.6 12.5 3.5 11.5 3.5C10.5 3.5 9.4 3.6 8.4 3.9C6.1 2.4 5.1 2.7 5.1 2.7C4.4 4.1 4.7 5.4 4.9 5.9C4.1 6.8 3.6 7.9 3.6 9.2C3.6 13.9 6.5 15 9.3 15.3C8.7 15.7 8.4 16.4 8.4 17.4V20.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.8 3.5L20.4 5.2V18.8L16.8 20.5L8.2 13.5L4.8 16.2L3.5 15.1V8.9L4.8 7.8L8.2 10.5L16.8 3.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16.8 3.5V20.5"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>
      )

    case 'Google AI Studio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.2"
            y="4.2"
            width="17.6"
            height="15.6"
            rx="3.2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M12 7.4C12.3 10.1 13.4 11.2 16.1 11.5C13.4 11.8 12.3 12.9 12 15.6C11.7 12.9 10.6 11.8 7.9 11.5C10.6 11.2 11.7 10.1 12 7.4Z"
            fill="currentColor"
          />
        </svg>
      )

    case 'Google Gemini API':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12.7 8.1 15.9 11.3 21.5 12C15.9 12.7 12.7 15.9 12 21.5C11.3 15.9 8.1 12.7 2.5 12C8.1 11.3 11.3 8.1 12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      )

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      )
  }
}

/* ════════════════════════════════════════════════════
   INTERACTIVE 3D BENTO PANEL WITH CURSOR REFLECTION
   ════════════════════════════════════════════════════ */

interface BentoCardProps {
  children: ReactNode
  className?: string
  tone?: 'primary' | 'secondary'
  index: number
}

function TiltBentoCard({
  children,
  className = '',
  tone = 'primary',
  index,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useFramerReducedMotion()
  const [hovered, setHovered] = useState(false)

  // Normalized mouse coordinates (-0.5 to 0.5) & percentage for spotlight
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const spotX = useMotionValue(50)
  const spotY = useMotionValue(50)

  const springConfig = { stiffness: 220, damping: 24, mass: 0.65 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5.5, -5.5])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5.5, 5.5])
  const liftY = useSpring(hovered && !prefersReduced ? -4 : 0, {
    stiffness: 260,
    damping: 24,
  })

  const surfaceGlow = useMotionTemplate`radial-gradient(300px circle at ${spotX}% ${spotY}%, ${
    tone === 'secondary' ? 'var(--sk-glow-2)' : 'var(--sk-glow-1)'
  }, transparent 72%)`

  const borderSheen = useMotionTemplate`radial-gradient(240px circle at ${spotX}% ${spotY}%, ${
    tone === 'secondary' ? 'var(--sk-rim-2)' : 'var(--sk-rim-1)'
  }, transparent 70%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    mouseX.set(px - 0.5)
    mouseY.set(py - 0.5)
    spotX.set(px * 100)
    spotY.set(py * 100)
  }

  const handleMouseEnter = () => {
    setHovered(true)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.55,
        delay: index * 0.075,
        ease: EASE_OUT_EXPO,
      }}
      className={`[perspective:1000px] ${className}`}
    >
      <motion.div
        ref={cardRef}
        data-tone={tone}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                y: liftY,
              }
        }
        className="skill-panel-3d group relative h-full rounded-2xl overflow-hidden flex flex-col"
      >
        {/* Top Machined Specular Edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--sk-edge-shine)] to-transparent"
        />

        {/* Animated Accent Highlight Top Beam on Hover */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            tone === 'secondary'
              ? 'bg-gradient-to-r from-[var(--sk-accent-2)] via-[var(--sk-accent)] to-transparent'
              : 'bg-gradient-to-r from-[var(--sk-accent)] via-[var(--sk-accent-2)] to-transparent'
          }`}
        />

        {/* Cursor-Tracking Light Reflection Surface Overlay */}
        {!prefersReduced && (
          <>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: surfaceGlow,
                opacity: hovered ? 1 : 0,
              }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
              style={{
                background: borderSheen,
                opacity: hovered ? 0.35 : 0,
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMask:
                  'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'exclude',
                WebkitMaskComposite: 'xor',
                padding: '1px',
              }}
            />
          </>
        )}

        {/* Inner Content Layer */}
        <div className="relative z-10 flex flex-col flex-1 p-6 sm:p-7">
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ════════════════════════════════════════════════════
   INDIVIDUAL TECHNOLOGY TILE
   ════════════════════════════════════════════════════ */

function TechTile({
  name,
  tone = 'primary',
  featured = false,
  compact = false,
}: {
  name: string
  tone?: 'primary' | 'secondary'
  featured?: boolean
  compact?: boolean
}) {
  const isSecondary = tone === 'secondary'

  return (
    <div
      data-tone={tone}
      className={`skill-tech-tile group/item rounded-xl flex items-center gap-3.5 ${
        featured
          ? 'p-4 sm:p-5 h-full'
          : compact
            ? 'px-4 py-3'
            : 'px-4 py-3.5'
      }`}
    >
      {/* Precision Icon Socket */}
      <div
        className={`shrink-0 rounded-lg flex items-center justify-center border border-[var(--sk-border)] transition-[transform,border-color,background-color] duration-200 group-hover/item:scale-105 ${
          featured ? 'w-12 h-12' : 'w-10 h-10'
        } ${
          isSecondary
            ? 'bg-[var(--accent-dim2)] text-[var(--sk-accent-2)] group-hover/item:border-[var(--sk-rim-2)]'
            : 'bg-[var(--accent-dim)] text-[var(--sk-accent)] group-hover/item:border-[var(--sk-rim-1)]'
        }`}
      >
        <TechLogo name={name} className={featured ? 'w-6 h-6' : 'w-5 h-5'} />
      </div>

      {/* Technology Label */}
      <div className="min-w-0 flex-1">
        <span
          className={`block font-display font-semibold tracking-[-0.015em] text-[var(--sk-text)] transition-colors duration-150 truncate ${
            featured ? 'text-base sm:text-[17px]' : 'text-[15px]'
          } ${
            isSecondary
              ? 'group-hover/item:text-[var(--sk-accent-2)]'
              : 'group-hover/item:text-[var(--sk-accent)]'
          }`}
        >
          {name}
        </span>
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════
   CARD HEADER (SECONDARY INDEX + COUNT + TITLE)
   ════════════════════════════════════════════════════ */

function CategoryHeader({
  group,
  index,
  tone,
}: {
  group: SkillCategory
  index: number
  tone: 'primary' | 'secondary'
}) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between gap-3 mb-2">
        <span
          className={`font-mono-tech text-[11px] font-medium tracking-[0.12em] opacity-80 ${
            tone === 'secondary' ? 'text-[var(--sk-accent-2)]' : 'text-[var(--sk-accent)]'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-mono-tech text-[11px] text-[var(--sk-muted)] opacity-75">
          {group.skills.length} {group.skills.length === 1 ? 'technology' : 'technologies'}
        </span>
      </div>
      <h3 className="font-display text-lg sm:text-[19px] font-semibold tracking-[-0.02em] text-[var(--sk-text)]">
        {group.category}
      </h3>
    </div>
  )
}

/* ════════════════════════════════════════════════════
   MAIN SKILLS SECTION — 3D BENTO TECHNOLOGY SHOWCASE
   ════════════════════════════════════════════════════ */

export default function Skills() {
  const byCategory = (name: string) => skills.find(s => s.category === name)

  const orderedCategories: {
    group: SkillCategory
    tone: 'primary' | 'secondary'
    spanClass: string
    layout: 'stack' | 'single' | 'tools' | 'ai'
  }[] = [
    {
      group: byCategory('Programming Languages') ?? skills[0],
      tone: 'primary',
      spanClass: '',
      layout: 'stack',
    },
    {
      group: byCategory('Frontend Development') ?? skills[1],
      tone: 'secondary',
      spanClass: '',
      layout: 'stack',
    },
    {
      group: byCategory('Database') ?? skills[2],
      tone: 'primary',
      spanClass: '',
      layout: 'single',
    },
    {
      group: byCategory('Development Tools') ?? skills[3],
      tone: 'secondary',
      spanClass: '',
      layout: 'tools',
    },
    {
      group: byCategory('AI Technologies') ?? skills[4],
      tone: 'primary',
      spanClass: 'md:col-span-2 lg:col-span-2',
      layout: 'ai',
    },
  ]

  return (
    <section
      id="skills"
      className="skills-showcase relative py-24 lg:py-32 border-t border-[var(--border)] overflow-x-clip"
    >
      {/* Subtle Architectural Grid & Ambient Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 skills-grid-backdrop"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/4 w-[420px] h-[420px] rounded-full blur-3xl opacity-45 skills-orb-primary"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/5 w-[440px] h-[440px] rounded-full blur-3xl opacity-45 skills-orb-secondary"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeader
          index="02. Skills"
          title="Technical Skills"
          subtitle="Technologies and tools I work with across my projects."
        />

        {/* Balanced 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {orderedCategories.map(({ group, tone, spanClass, layout }, idx) => (
            <TiltBentoCard
              key={group.category}
              index={idx}
              tone={tone}
              className={spanClass}
            >
              <CategoryHeader group={group} index={idx} tone={tone} />

              {/* Row 1 Standard 2-Item Stack (Programming Languages & Frontend Development) */}
              {layout === 'stack' && (
                <div className="mt-auto grid grid-cols-1 gap-3">
                  {group.skills.map(skill => (
                    <TechTile key={skill} name={skill} tone={tone} />
                  ))}
                </div>
              )}

              {/* Row 1 Single-Item Showcase (Database — Firebase) */}
              {layout === 'single' && (
                <div className="mt-auto flex-1 flex flex-col justify-between gap-3">
                  {group.skills.map(skill => (
                    <div
                      key={skill}
                      data-tone={tone}
                      className="skill-tech-tile group/item relative flex-1 rounded-xl p-5 flex flex-col justify-between gap-4 overflow-hidden min-h-[136px]"
                    >
                      {/* Subtle Geometric Background Accent */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 rounded-full opacity-55 transition-opacity duration-300 group-hover/item:opacity-90 skills-orb-primary"
                      />

                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[var(--accent-dim)] text-[var(--sk-accent)] border border-[var(--sk-border)] group-hover/item:border-[var(--sk-rim-1)] transition-[transform,border-color] duration-200 group-hover/item:scale-105">
                          <TechLogo name={skill} className="w-6 h-6" />
                        </div>
                        <span className="font-mono-tech text-[11px] text-[var(--sk-muted)] opacity-75">
                          01
                        </span>
                      </div>

                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <span className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--sk-text)] group-hover/item:text-[var(--sk-accent)] transition-colors duration-150">
                          {skill}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Row 2 3-Item Compact Stack (Development Tools) */}
              {layout === 'tools' && (
                <div className="mt-auto grid grid-cols-1 gap-2.5">
                  {group.skills.map(skill => (
                    <TechTile key={skill} name={skill} tone={tone} compact />
                  ))}
                </div>
              )}

              {/* Row 2 Wide 2-Column Showcase (AI Technologies) */}
              {layout === 'ai' && (
                <div className="mt-auto flex-1 flex flex-col justify-between gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
                    {group.skills.map((skill, si) => {
                      const itemTone = si === 0 ? 'primary' : 'secondary'
                      return (
                        <div
                          key={skill}
                          data-tone={itemTone}
                          className="skill-tech-tile group/item relative rounded-xl p-5 flex flex-col justify-between gap-5 overflow-hidden min-h-[144px]"
                        >
                          {/* Subtle Corner Ambient Radial */}
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-55 transition-opacity duration-300 group-hover/item:opacity-95 ${
                              itemTone === 'secondary'
                                ? 'skills-orb-secondary'
                                : 'skills-orb-primary'
                            }`}
                          />

                          <div className="relative z-10 flex items-center justify-between gap-3">
                            <div
                              className={`w-12 h-12 rounded-xl flex items-center justify-center border border-[var(--sk-border)] transition-[transform,border-color] duration-200 group-hover/item:scale-105 ${
                                itemTone === 'secondary'
                                  ? 'bg-[var(--accent-dim2)] text-[var(--sk-accent-2)] group-hover/item:border-[var(--sk-rim-2)]'
                                  : 'bg-[var(--accent-dim)] text-[var(--sk-accent)] group-hover/item:border-[var(--sk-rim-1)]'
                              }`}
                            >
                              <TechLogo name={skill} className="w-6 h-6" />
                            </div>
                            <span className="font-mono-tech text-[11px] text-[var(--sk-muted)] opacity-70">
                              {String(si + 1).padStart(2, '0')}
                            </span>
                          </div>

                          <div className="relative z-10 flex items-center justify-between gap-3">
                            <span
                              className={`font-display text-base sm:text-[17px] font-semibold tracking-[-0.015em] text-[var(--sk-text)] transition-colors duration-150 ${
                                itemTone === 'secondary'
                                  ? 'group-hover/item:text-[var(--sk-accent-2)]'
                                  : 'group-hover/item:text-[var(--sk-accent)]'
                              }`}
                            >
                              {skill}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Subtle Architectural Alignment Footer Inside Wide AI Panel */}
                  <div className="pt-3 border-t border-[var(--sk-border)] flex items-center justify-between gap-4 text-xs text-[var(--sk-muted)]">
                    <span className="font-mono-tech text-[11px] opacity-80">
                      AI Technologies
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--sk-accent-2)]">
                      {group.skills.join(' · ')}
                    </span>
                  </div>
                </div>
              )}
            </TiltBentoCard>
          ))}
        </div>
      </div>
    </section>
  )
}
