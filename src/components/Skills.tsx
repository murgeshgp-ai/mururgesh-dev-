import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { skills } from '../data/portfolio'
import { VIEWPORT_ONCE, staggerContainer, scaleRevealItem } from './MotionPrimitives'

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 lg:py-32 bg-[var(--bg-2)] border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="02. Skills"
          title="Technical Skills"
          subtitle="Technologies and tools I work with across my projects."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skills.map((group, gi) => {
            const isAI = group.category === 'AI Technologies'
            return (
              <motion.div
                key={group.category}
                variants={scaleRevealItem}
                className={`surface-card surface-card-interactive rounded-2xl p-6 sm:p-7 flex flex-col ${
                  isAI ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span
                    className={`font-mono-tech text-xs font-medium ${
                      isAI ? 'text-[var(--accent-2)]' : 'text-[var(--accent)]'
                    }`}
                  >
                    {String(gi + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--text-4)]">
                    {group.skills.length}{' '}
                    {group.skills.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[var(--text)] mb-5">
                  {group.category}
                </h3>

                {/* Hairline Skill List with Subtle Micro-Slide */}
                <ul
                  className={`mt-auto divide-y divide-[var(--border)] border-t border-[var(--border)] ${
                    isAI ? 'sm:grid sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0' : ''
                  }`}
                >
                  {group.skills.map((skill, si) => (
                    <li
                      key={skill}
                      className={`py-3 flex items-center justify-between gap-3 group ${
                        isAI && si > 0 ? 'border-t border-[var(--border)] sm:border-t-0' : ''
                      }`}
                    >
                      <span className="text-[15px] font-medium text-[var(--text-2)] group-hover:text-[var(--text)] transition-[color,transform] duration-150 group-hover:translate-x-1">
                        {skill}
                      </span>
                      <span
                        className={`font-mono-tech text-[11px] transition-colors duration-150 ${
                          isAI
                            ? 'text-[var(--text-4)] group-hover:text-[var(--accent-2)]'
                            : 'text-[var(--text-4)] group-hover:text-[var(--accent)]'
                        }`}
                      >
                        {String(si + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
