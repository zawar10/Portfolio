import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../../data/experience'
import { Reveal } from '../animations/Reveal'
import { SectionTitle } from '../ui/SectionTitle'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-[color:color-mix(in_oklab,var(--color-border)_55%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_96%,transparent)] py-20 dark:bg-[color:color-mix(in_oklab,var(--color-surface)_90%,black)]"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-14">
        <Reveal>
          <SectionTitle
            kicker="Experience"
            title="Shipping real MERN workflows in remote teams."
            description="Hands-on internships focused on pragmatic delivery: APIs first, cohesive UI, disciplined Git."
          />
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="absolute bottom-6 left-[18px] top-6 w-px bg-gradient-to-b from-[color-mix(in_oklab,var(--color-accent)_55%,transparent)] via-[color-mix(in_oklab,var(--color-border)_70%,transparent)] to-transparent md:left-[22px]" />

          <ul className="space-y-10">
            {experience.map((job, idx) => (
              <Reveal key={`${job.company}-${job.period}`} delay={idx * 0.05}>
                <li className="relative pl-12 md:pl-16">
                  <span className="absolute left-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--color-accent)_45%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_62%,transparent)] shadow-[var(--shadow-glow)] md:left-3">
                    <Briefcase className="h-[18px] w-[18px] text-[var(--color-accent)]" aria-hidden />
                  </span>
                  <motion.article
                    whileHover={{ y: -3 }}
                    className="rounded-3xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] p-7 shadow-[0_30px_90px_-55px_oklch(0_0_0/0.55)] backdrop-blur-md"
                  >
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
                          {job.period}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-[var(--color-fg)]">
                          {job.role}
                        </h3>
                      </div>
                      <span className="rounded-full border border-[color-mix(in_oklab,var(--color-border)_70%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_65%,transparent)] px-3 py-1 font-mono text-xs text-[var(--color-muted)]">
                        {job.location}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--color-fg)]">
                      {job.company}
                    </p>
                    <ul className="mt-5 space-y-3 text-sm text-[var(--color-muted)]">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)] shadow-[0_0_10px_oklch(0.75_0.14_165/0.55)]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
