import { motion } from 'framer-motion'
import { Code2 } from 'lucide-react'
import { GlowButton } from '../ui/GlowButton'
import { TerminalBody, TerminalChrome } from '../terminal/TerminalPanel'
import { Typewriter } from '../terminal/Typewriter'
import { profile } from '../../data/profile'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const shellLine = 'deploy --target production --strategy canary'

export function HeroSection() {
  const reduce = usePrefersReducedMotion()

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] scroll-mt-24 overflow-hidden"
    >
      <div className="mx-auto grid min-h-[100dvh] max-w-7xl grid-cols-1 items-end gap-10 px-5 pb-16 pt-36 md:grid-cols-12 md:px-10 md:pb-20 lg:gap-14 lg:px-14">
        <div className="relative z-[1] md:col-span-7">
          <motion.p
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,var(--color-border)_80%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-muted)]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.21, 0.61, 0.35, 1] }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_oklch(0.75_0.14_165/0.75)]" />
            MERN · Backend · AI/ML
          </motion.p>

          <motion.h1
            className="max-w-xl text-pretty text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--color-fg)] sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.05,
              ease: [0.21, 0.61, 0.35, 1],
            }}
          >
            {profile.headline}
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[var(--color-muted)] md:text-lg"
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.12,
              ease: [0.21, 0.61, 0.35, 1],
            }}
          >
            {profile.subtitle}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: reduce ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.2,
              ease: [0.21, 0.61, 0.35, 1],
            }}
          >
            <GlowButton href="#projects" variant="primary">
              View Projects
            </GlowButton>
            <GlowButton href="#contact" variant="ghost">
              Contact Me
            </GlowButton>
          </motion.div>

          <motion.div
            className="mt-10 rounded-2xl border border-[color-mix(in_oklab,var(--color-accent)_38%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] p-4 font-mono text-sm shadow-[0_30px_90px_-45px_oklch(0_0_0/0.55)] backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <div className="mb-2 flex items-center gap-2 text-[11px] text-[var(--color-muted)]">
              <Code2 className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
              <span>boot_sequence.sh</span>
            </div>
            <div className="text-[var(--color-fg)]">
              <Typewriter prefix="$ " text={`${shellLine} && echo ok`} speed={30} />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative z-[1] md:col-span-5"
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >
          <div className="relative isolate">
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_30%_0%,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent_60%)] blur-2xl" />
            <div className="relative overflow-visible">
              <TerminalChrome title="zawar@engineer" subtitle="~/systems" />
              <TerminalBody className="space-y-3">
                <p className="text-[var(--color-muted)]">
                  {'// '}stack.ts — production profile
                </p>
                <p>
                  <span className="text-[var(--color-accent)]">const</span>{' '}
                  focus = [
                  <span className="text-[color-mix(in_oklab,var(--color-fg)_85%,var(--color-muted))]">
                    &apos;MERN&apos;, &apos;REST&apos;, &apos;AI/ML&apos;
                  </span>
                  ]
                </p>
                <p>
                  <span className="text-[var(--color-accent)]">export</span>{' '}
                  <span className="text-[color-mix(in_oklab,var(--color-fg)_85%,var(--color-muted))]">
                    async function
                  </span>{' '}
                  <span className="text-[var(--color-fg)]">buildProduct</span>
                  () {'{'}
                </p>
                <p className="pl-3 text-[var(--color-muted)]">
                  return scalableArchitecture + delightfulUX
                </p>
                <p>{'}'}</p>
              </TerminalBody>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
