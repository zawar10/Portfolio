import { motion, type MotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface StaggerProps {
  children: ReactNode
  className?: string
  stagger?: number
  delayChildren?: number
}

export function Stagger({
  children,
  className,
  stagger = 0.08,
  delayChildren = 0.05,
}: StaggerProps) {
  const reduce = usePrefersReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  const group: MotionProps = {
    initial: 'hidden',
    whileInView: 'visible',
    viewport: { once: true, margin: '-12% 0px' },
    variants: {
      hidden: {},
      visible: {
        transition: { staggerChildren: stagger, delayChildren },
      },
    },
  }

  return (
    <motion.div className={className} {...group}>
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const reduce = usePrefersReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.48,
          ease: [0.21, 0.61, 0.35, 1] as const,
        },
      },
  }

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  )
}
