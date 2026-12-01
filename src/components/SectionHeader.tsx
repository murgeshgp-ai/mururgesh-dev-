import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

interface Props {
  index: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export default function SectionHeader({ index, title, subtitle, align = 'left' }: Props) {
  const { ref, isVisible } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.3 })
  const center = align === 'center'

  return (
    <div ref={ref} className={`mb-14 ${center ? 'text-center' : ''}`}>
      {/* Index tag */}
      <div
        className="inline-flex items-center gap-2 mb-4"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.5s ease, transform 0.5s ease',
        }}
      >
        <span
          className="w-5 h-px"
          style={{ background: 'var(--accent)' }}
        />
        <span
          className="font-mono text-xs tracking-[0.3em] uppercase"
          style={{ color: 'var(--accent)', opacity: 0.8 }}
        >
          {index}
        </span>
      </div>

      {/* Heading */}
      <h2
        className="font-bold text-4xl sm:text-5xl leading-[1.05] tracking-tight mb-4"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          color: 'var(--text)',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 80ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 80ms',
        }}
      >
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`text-base leading-relaxed max-w-xl ${center ? 'mx-auto' : ''}`}
          style={{
            color: 'var(--text-3)',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(12px)',
            transition: 'opacity 0.6s ease 160ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) 160ms',
          }}
        >
          {subtitle}
        </p>
      )}

      {/* Animated accent line */}
      <div
        className={`mt-6 flex items-center gap-1.5 ${center ? 'justify-center' : ''}`}
        style={{
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.4s ease 240ms',
        }}
      >
        <span
          className="h-[2px] rounded-full"
          style={{
            background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
            width: isVisible ? '32px' : '0px',
            transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1) 300ms',
          }}
        />
        <span
          className="h-[2px] rounded-full"
          style={{
            background: 'var(--accent)',
            opacity: 0.4,
            width: isVisible ? '8px' : '0px',
            transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1) 400ms',
          }}
        />
        <span
          className="h-[2px] rounded-full"
          style={{
            background: 'var(--accent-2)',
            opacity: 0.3,
            width: isVisible ? '4px' : '0px',
            transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1) 480ms',
          }}
        />
      </div>
    </div>
  )
}
