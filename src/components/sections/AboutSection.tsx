import { motion } from 'framer-motion'
import { MapPin, School, Sparkles } from 'lucide-react'
import { profile, stats } from '../../data/profile'
import { Reveal } from '../animations/Reveal'
import { Stagger, StaggerItem } from '../animations/Stagger'
import { TerminalBody, TerminalChrome } from '../terminal/TerminalPanel'
import { SectionTitle } from '../ui/SectionTitle'

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[color:color-mix(in_oklab,var(--color-border)_55%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_96%,transparent)] py-20 dark:bg-[color:color-mix(in_oklab,var(--color-surface)_90%,black)]"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-14">
        <Reveal>
          <SectionTitle
            kicker="About"
            title="Engineering systems with clarity, speed, and intent."
            description="I build full-stack products with a backend-first mindset—pairing pragmatic architecture with approachable interfaces."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_420px]">
          <Reveal delay={0.05}>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((s) => (
                <motion.article
                  key={s.label}
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-2xl border border-[color:color-mix(in_oklab,var(--color-accent)_38%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] p-5 shadow-[0_24px_80px_-50px_oklch(0_0_0/0.55)] backdrop-blur-md"
                >
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--color-accent)_60%,transparent)] to-transparent opacity-80" />
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--color-muted)]">
                    {s.label}
                  </p>
                  <p className="mt-3 font-mono text-3xl tracking-tight text-[var(--color-fg)]">
                    {s.value}
                    <span className="text-lg text-[var(--color-accent)]">{s.suffix}</span>
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">{s.hint}</p>
                </motion.article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative">
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_20%_0%,color-mix(in_oklab,var(--color-accent)_16%,transparent),transparent_55%)] blur-2xl" />
              <TerminalChrome title="profile.readme" subtitle="structured" />
              <TerminalBody className="space-y-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-muted)]">
                    identity
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[var(--color-fg)]">
                    {profile.name}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">{profile.role}</p>
                </div>
                <div className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
                  <School className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden />
                  <span>
                    {profile.education.degree} · {profile.education.school}
                    <br />
                    <span className="text-[var(--color-fg)]">{profile.education.note}</span>
                  </span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[var(--color-muted)]">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden />
                  <span>
                    AI/ML program: <span className="text-[var(--color-fg)]">{profile.program}</span>
                  </span>
                </div>
              </TerminalBody>
            </div>
          </Reveal>
        </div>

        <div className="mt-14">
          <Reveal>
            <h3 className="text-lg font-semibold text-[var(--color-fg)]">Focus areas</h3>
            <p className="mt-2 max-w-3xl text-[var(--color-muted)]">
              Passionate Software Engineering student with strong interest in:
            </p>
          </Reveal>
          <Stagger className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {profile.summaryPoints.map((p) => (
              <StaggerItem key={p}>
                <div className="rounded-2xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] px-4 py-3 font-mono text-sm text-[var(--color-fg)] shadow-sm backdrop-blur-md">
                  <span className="text-[var(--color-accent)]">→</span> {p}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal delay={0.05} className="mt-12">
          <div className="relative overflow-hidden rounded-3xl border border-[color:color-mix(in_oklab,var(--color-border)_70%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_50%,transparent)] p-8 backdrop-blur-md">
            <div className="absolute left-8 top-0 h-full w-px bg-gradient-to-b from-[color-mix(in_oklab,var(--color-accent)_55%,transparent)] via-[color-mix(in_oklab,var(--color-border)_70%,transparent)] to-transparent" />
            <div className="relative pl-8">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
                timeline
              </p>
              <div className="mt-4 space-y-6">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-fg)]">
                    {profile.education.degree}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    {profile.education.school} · {profile.education.note}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-fg)]">
                    {profile.program}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    Specialized practical track in applied machine learning
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
