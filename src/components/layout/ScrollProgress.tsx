import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  })

  return (
    <motion.div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[var(--color-accent)] via-[color-mix(in_oklab,var(--color-accent)_70%,white)] to-[var(--color-accent)]"
      style={{ scaleX }}
      aria-hidden
    />
  )
}
