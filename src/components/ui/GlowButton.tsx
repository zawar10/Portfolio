import { motion } from 'framer-motion'
import type { ComponentProps } from 'react'
import { cn } from '../../utils/cn'

type Props = ComponentProps<typeof motion.a> & {
  variant?: 'primary' | 'ghost'
}

export function GlowButton({
  className,
  variant = 'primary',
  ...rest
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]'
  const styles =
    variant === 'primary'
      ? 'border border-[color-mix(in_oklab,var(--color-accent)_55%,transparent)] bg-[color:color-mix(in_oklab,var(--color-accent)_18%,transparent)] text-[var(--color-fg)] shadow-[var(--shadow-glow)] hover:bg-[color:color-mix(in_oklab,var(--color-accent)_28%,transparent)]'
      : 'border border-[color-mix(in_oklab,var(--color-border)_90%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] text-[var(--color-fg)] hover:border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-border))]'

  return (
    <motion.a
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={cn(base, styles, className)}
      {...rest}
    />
  )
}
