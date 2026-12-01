import { Code2, Brain, Lightbulb, GraduationCap, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { personal } from '../data/portfolio'
import {
  VIEWPORT_ONCE,
  staggerContainer,
  staggerFastContainer,
  fadeUpItem,
  scaleRevealItem,
} from './MotionPrimitives'

const FOCUS_AREAS = [
  {
    icon: Code2,
    label: 'Software Development',
    desc: 'Learning to build web applications with modern frameworks and tools.',
    accent: 'primary' as const,
  },
  {
    icon: Brain,
    label: 'Artificial Intelligence',
    desc: 'Exploring AI through hands-on projects using the Google Gemini API.',
    accent: 'secondary' as const,
  },
  {
    icon: Lightbulb,
    label: 'Real-World Problems',
    desc: 'Interested in building practical solutions that address everyday challenges.',
    accent: 'primary' as const,
  },
  {
    icon: GraduationCap,
    label: 'Continuous Learning',
    desc: 'Growing through academic coursework, personal projects and hackathons.',
    accent: 'secondary' as const,
  },
]

const PROFILE_FACTS = [
  { label: 'Degree', value: 'B.E. CSE' },
  { label: 'Semester', value: '3rd — 2028 batch' },
  { label: 'CGPA', value: `${personal.cgpa} / 10` },
  { label: 'Location', value: 'Ranebennur, KA' },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          index="01. About"
          title="Who I Am"
          subtitle="Engineering fundamentals paired with curiosity for practical software and applied AI."
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Narrative Column with Staggered Paragraph Reveal */}
          <motion.div
            variants={staggerFastContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6 space-y-5"
          >
            <motion.p
              variants={fadeUpItem}
              className="text-base sm:text-[17px] leading-[1.75] text-[var(--text-2)]"
            >
              I'm a third-semester Computer Science Engineering student at P.E.S. Institute of
              Technology and Management, currently pursuing my B.E. with a CGPA of{' '}
              <strong className="font-mono-tech font-semibold text-[var(--accent)]">
                8.46/10
              </strong>
              .
            </motion.p>

            <motion.p
              variants={fadeUpItem}
              className="text-[15px] leading-[1.75] text-[var(--text-3)]"
            >
              My interest in technology started with wanting to understand how software works, and
              that curiosity has grown into building actual projects. Right now I focus on web
              development and exploring how AI tools like the Google Gemini API can make
              applications genuinely smarter.
            </motion.p>

            <motion.p
              variants={fadeUpItem}
              className="text-[15px] leading-[1.75] text-[var(--text-3)]"
            >
              Beyond coursework, I've built projects spanning plant care AI, rainwater harvesting
              feasibility and multilingual sentiment analysis — each one pushing me to learn
              something new and practical.
            </motion.p>

            <motion.p
              variants={fadeUpItem}
              className="text-[15px] leading-[1.75] text-[var(--text-3)]"
            >
              I've also participated in hackathons including the Smart India Hackathon and Code
              Arena 2026 at BIET, Davanagere, gaining experience working in teams under pressure.
            </motion.p>

            {/* Hairline Profile Metadata Strip */}
            <motion.dl
              variants={fadeUpItem}
              className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 pt-6 mt-6 border-t border-[var(--border)]"
            >
              {PROFILE_FACTS.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs text-[var(--text-4)] mb-1">{label}</dt>
                  <dd className="text-sm font-semibold text-[var(--text)] font-mono-tech">
                    {value}
                  </dd>
                </div>
              ))}
            </motion.dl>

            {/* Resume CTA */}
            <motion.div variants={fadeUpItem} className="pt-4">
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold rounded-xl btn-secondary whitespace-nowrap"
              >
                <Download
                  size={15}
                  className="transition-transform duration-150 group-hover:translate-y-0.5"
                />
                View Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Focus Areas Grid with Staggered Scale Reveal */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {FOCUS_AREAS.map(({ icon: Icon, label, desc, accent }) => {
              const isSecondary = accent === 'secondary'
              return (
                <motion.div
                  key={label}
                  variants={scaleRevealItem}
                  className="surface-card surface-card-interactive group rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-105 ${
                        isSecondary
                          ? 'bg-[var(--accent-dim2)] text-[var(--accent-2)]'
                          : 'bg-[var(--accent-dim)] text-[var(--accent)]'
                      }`}
                    >
                      <Icon size={19} />
                    </div>
                    <h3 className="font-display text-base font-semibold tracking-[-0.015em] text-[var(--text)] mb-2">
                      {label}
                    </h3>
                    <p className="text-sm leading-[1.65] text-[var(--text-3)]">
                      {desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
