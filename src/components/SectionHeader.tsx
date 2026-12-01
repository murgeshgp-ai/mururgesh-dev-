import type { ReactNode } from 'react'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

interface Props {
  index: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  action?: ReactNode
}

export default function SectionHeader({ index, title, subtitle, align = 'left', action }: Props) {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.15 })
  const center = align === 'center'

  return (
    <div
      ref={ref}
      data-visible={isVisible}
      className={`reveal-block mb-12 lg:mb-14 flex flex-col gap-6 ${
        action && !center ? 'lg:flex-row lg:items-end lg:justify-between' : ''
      } ${center ? 'text-center items-center' : ''}`}
    >
      <div className={center ? 'max-w-2xl' : 'max-w-2xl'}>
        <div
          className={`inline-flex items-center gap-3 mb-3 ${center ? 'justify-center' : ''}`}
        >
          <span
            className="h-px w-6 bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="font-mono-tech text-xs font-medium tracking-[0.12em] text-[var(--accent)]">
            {index}
          </span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.08] text-[var(--text)]">
          {title}
        </h2>

        {subtitle && (
          <p
            className={`mt-3.5 text-[15px] sm:text-base leading-[1.68] text-[var(--text-3)] ${
              center ? 'mx-auto max-w-xl' : 'max-w-xl'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <div className="shrink-0">
          {action}
        </div>
      )}
    </div>
  )
}
