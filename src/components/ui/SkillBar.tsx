import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function SkillBar({ label, value }: { label: string; value: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = usePrefersReducedMotion()

  const target = reduce || inView ? `${value}%` : '0%'

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono text-[var(--color-fg)]">{label}</span>
        <span className="font-mono text-[11px] text-[var(--color-muted)]">
          {value}%
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[color:color-mix(in_oklab,var(--color-border)_55%,transparent)]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[color-mix(in_oklab,var(--color-accent)_65%,transparent)]"
          initial={false}
          animate={{ width: target }}
          transition={{
            duration: reduce ? 0 : 0.9,
            ease: [0.21, 0.61, 0.35, 1] as const,
          }}
        />
      </div>
    </div>
  )
}
