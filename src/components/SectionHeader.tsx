import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './MotionPrimitives'

interface Props {
  index: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  action?: ReactNode
}

export default function SectionHeader({ index, title, subtitle, align = 'left', action }: Props) {
  const center = align === 'center'

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={`mb-12 lg:mb-14 flex flex-col gap-6 ${
        action && !center ? 'lg:flex-row lg:items-end lg:justify-between' : ''
      } ${center ? 'text-center items-center' : ''}`}
    >
      <div className="max-w-2xl">
        <div
          className={`inline-flex items-center gap-3 mb-3 ${center ? 'justify-center' : ''}`}
        >
          <motion.span
            variants={{
              hidden: { scaleX: 0 },
              visible: {
                scaleX: 1,
                transition: { duration: 0.45, ease: EASE_OUT_EXPO },
              },
            }}
            className="h-px w-7 origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
            aria-hidden="true"
          />
          <motion.span
            variants={{
              hidden: { opacity: 0, x: -6 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.4, delay: 0.06, ease: EASE_OUT_EXPO },
              },
            }}
            className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[var(--accent)]"
          >
            {index}
          </motion.span>
        </div>

        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.52, delay: 0.08, ease: EASE_OUT_EXPO },
            },
          }}
          className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.08] text-[var(--text)]"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO },
              },
            }}
            className={`mt-3.5 text-[15px] sm:text-base leading-[1.68] text-[var(--text-3)] ${
              center ? 'mx-auto max-w-xl' : 'max-w-xl'
            }`}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {action && (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.45, delay: 0.18, ease: EASE_OUT_EXPO },
            },
          }}
          className="shrink-0"
        >
          {action}
        </motion.div>
      )}
    </motion.div>
  )
}
