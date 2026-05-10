import { motion } from 'framer-motion'
import { skillCategories } from '../../data/skills'
import { Reveal } from '../animations/Reveal'
import { SectionTitle } from '../ui/SectionTitle'
import { SkillBar } from '../ui/SkillBar'

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-[color:color-mix(in_oklab,var(--color-border)_55%,transparent)] py-20"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-14">
        <Reveal>
          <SectionTitle
            kicker="Skills"
            title="A toolkit tuned for production engineering."
            description="Categorized capabilities across backend, frontend, AI/ML, CS foundations, and day-to-day tooling."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={0.04 * i}>
              <motion.article
                whileHover={{ y: -4 }}
                className="relative h-full overflow-hidden rounded-3xl border border-[color:color-mix(in_oklab,var(--color-accent)_35%,var(--color-border))] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] p-6 shadow-[0_30px_90px_-55px_oklch(0_0_0/0.55)] backdrop-blur-md"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_30%_30%,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent_65%)] blur-2xl" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
                      {cat.title}
                    </p>
                    <span className="rounded-full border border-[color-mix(in_oklab,var(--color-border)_70%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_70%,transparent)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[var(--color-muted)]">
                      module
                    </span>
                  </div>
                  <div className="mt-6 space-y-4">
                    {cat.items.map((item) => (
                      <SkillBar key={item.name} label={item.name} value={item.level} />
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
