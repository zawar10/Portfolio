import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { cn } from '../../utils/cn'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useTheme } from '../../hooks/useTheme'

export function AmbientBackground() {
  const reduce = usePrefersReducedMotion()
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const [pos, setPos] = useState({ x: 0.5, y: 0.45 })

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      setPos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  const cursorGlow = reduce
    ? undefined
    : `radial-gradient(880px circle at ${pos.x * 100}% ${pos.y * 100}%, color-mix(in oklab, var(--color-accent) ${
        isLight ? '34%' : '22%'
      }, transparent), transparent ${isLight ? '50%' : '55%'})`

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className={cn('absolute inset-0 grid-bg', isLight ? 'opacity-95' : 'opacity-80')} />

      {/* Light theme: richer wash (soft-light fades to white — avoid it) */}
      <div
        className={cn(
          'absolute inset-0',
          isLight
            ? 'opacity-[0.85] saturate-110 mix-blend-multiply'
            : 'opacity-40 mix-blend-soft-light',
        )}
        style={{ background: cursorGlow }}
      />

      <motion.div
        className="gradient-orbit absolute -left-32 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_30%_30%,color-mix(in_oklab,var(--color-accent)_32%,transparent),transparent_62%)] blur-3xl dark:bg-[radial-gradient(circle_at_30%_30%,color-mix(in_oklab,var(--color-accent)_28%,transparent),transparent_65%)]"
        animate={
          reduce
            ? undefined
            : isLight
              ? { opacity: [0.58, 0.88, 0.62], scale: [1, 1.05, 1] }
              : { opacity: [0.45, 0.75, 0.5], scale: [1, 1.05, 1] }
        }
        transition={{
          duration: 18,
          repeat: reduce ? 0 : Number.POSITIVE_INFINITY,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="gradient-orbit absolute -bottom-48 -right-40 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_60%_50%,color-mix(in_oklab,var(--color-accent)_26%,transparent),transparent_58%)] blur-3xl dark:bg-[radial-gradient(circle_at_60%_50%,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent_60%)]"
        style={{ animationDelay: '2s' }}
        animate={
          reduce
            ? undefined
            : isLight
              ? { opacity: [0.48, 0.78, 0.52], scale: [1.02, 1, 1.06] }
              : { opacity: [0.35, 0.65, 0.4], scale: [1.02, 1, 1.06] }
        }
        transition={{
          duration: 22,
          repeat: reduce ? 0 : Number.POSITIVE_INFINITY,
          ease: 'easeInOut',
        }}
      />

      {/* Light: lighter foot fade so body vignette stays visible */}
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-b from-transparent via-transparent',
          isLight
            ? 'to-[color:color-mix(in_oklab,var(--color-surface)_72%,transparent)]'
            : 'to-[color:color-mix(in_oklab,var(--color-surface)_88%,transparent)]',
        )}
      />
    </div>
  )
}
