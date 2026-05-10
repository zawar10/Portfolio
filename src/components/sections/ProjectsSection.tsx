import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useMemo, useState } from 'react'
import type { Project } from '../../types'
import { projects } from '../../data/projects'
import { Reveal } from '../animations/Reveal'
import { SectionTitle } from '../ui/SectionTitle'

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project
  onOpen: (p: Project) => void
}) {
  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[color:color-mix(in_oklab,var(--color-accent)_35%,var(--color-border))] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_58%,transparent)] shadow-[0_40px_120px_-60px_oklch(0_0_0/0.65)] backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent_58%)]" />
      </div>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative flex flex-1 flex-col text-left"
      >
        <div className="relative h-44 overflow-hidden border-b border-[color:color-mix(in_oklab,var(--color-border)_65%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)]">
          <div className="absolute inset-6 rounded-2xl border border-[color-mix(in_oklab,var(--color-border)_78%,transparent)] bg-[linear-gradient(140deg,color-mix(in_oklab,var(--color-surface-elevated)_65%,transparent),color-mix(in_oklab,var(--color-accent)_14%,transparent))] shadow-inner backdrop-blur-sm">
            <pre className="h-full overflow-hidden p-5 font-mono text-[11px] leading-relaxed text-[var(--color-muted)]">
              <span className="text-[var(--color-accent)]">import</span> {'{ build } '}
              <span className="text-[var(--color-accent)]">from</span>{' '}
              <span className="text-[color-mix(in_oklab,var(--color-fg)_75%,var(--color-muted))]">
                &apos;{project.slug}&apos;
              </span>
              {'\n\n'}
              <span className="text-[var(--color-muted)]">// premium module · production-grade</span>
              {'\n'}
              <span className="text-[var(--color-accent)]">export</span> <span className="text-[var(--color-fg)]">default</span> build
            </pre>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[color:color-mix(in_oklab,var(--color-surface-elevated)_92%,transparent)] to-transparent" />
        </div>

        <div className="relative flex flex-1 flex-col p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
                featured
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--color-fg)]">
                {project.title}
              </h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_60%,transparent)] text-[var(--color-fg)] transition group-hover:border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-border))]">
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </span>
          </div>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-muted)]">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.slice(0, 5).map((t) => (
              <span
                key={t}
                className="rounded-full border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-3 py-1 font-mono text-[11px] text-[var(--color-fg)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </button>

      <div className="relative flex flex-wrap gap-3 border-t border-[color:color-mix(in_oklab,var(--color-border)_65%,transparent)] p-6">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-fg)] transition hover:border-[color-mix(in_oklab,var(--color-accent)_40%,var(--color-border))]"
          >
            <FaGithub className="h-4 w-4" aria-hidden /> GitHub
          </a>
        ) : null}
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--color-accent)_45%,transparent)] bg-[color:color-mix(in_oklab,var(--color-accent)_16%,transparent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-fg)] transition hover:bg-[color:color-mix(in_oklab,var(--color-accent)_22%,transparent)]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden /> Live demo
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-4 py-2.5 text-sm font-semibold text-[var(--color-fg)] transition hover:border-[color-mix(in_oklab,var(--color-accent)_40%,var(--color-border))]"
          >
            <Layers className="h-4 w-4" aria-hidden /> Deep dive
          </button>
        )}
      </div>
    </motion.article>
  )
}

export default function ProjectsSection() {
  const [open, setOpen] = useState<Project | null>(null)

  const sorted = useMemo(() => projects, [])

  return (
    <>
      <section
        id="projects"
        className="scroll-mt-24 border-t border-[color:color-mix(in_oklab,var(--color-border)_55%,transparent)] py-20"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-14">
          <Reveal>
            <SectionTitle
              kicker="Projects"
              title="Shipped systems that feel premium at every layer."
              description="From MERN company platforms to ML-powered learning tools and robust booking backends—built with intent, observability, and polish."
            />
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {sorted.map((p, i) => (
              <Reveal key={p.slug} delay={0.05 * i}>
                <ProjectCard project={p} onOpen={setOpen} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-[oklch(0.1_0.02_280/0.62)] backdrop-blur-sm"
              aria-label="Close project details"
              onClick={() => setOpen(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 18, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative z-[1] w-full max-w-3xl overflow-hidden rounded-3xl border border-[color:color-mix(in_oklab,var(--color-accent)_45%,var(--color-border))] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_78%,transparent)] shadow-[0_60px_160px_-70px_oklch(0_0_0/0.75)] backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[color:color-mix(in_oklab,var(--color-border)_70%,transparent)] px-7 py-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    project.module
                  </p>
                  <h2
                    id="project-dialog-title"
                    className="mt-2 text-2xl font-semibold text-[var(--color-fg)]"
                  >
                    {open.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] text-[var(--color-fg)] transition hover:border-[color-mix(in_oklab,var(--color-accent)_40%,var(--color-border))]"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="max-h-[70dvh] overflow-y-auto px-7 py-6">
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {open.longDescription}
                </p>
                <div className="mt-6 rounded-2xl border border-[color:color-mix(in_oklab,var(--color-border)_70%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] p-5 font-mono text-[12px] leading-relaxed text-[var(--color-fg)]">
                  <p className="text-[var(--color-muted)]">{'// '}highlights</p>
                  <ul className="mt-3 space-y-2 text-[var(--color-muted)]">
                    {open.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span className="text-[var(--color-accent)]">–</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {open.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-3 py-1 font-mono text-[11px] text-[var(--color-fg)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {open.githubUrl ? (
                    <a
                      href={open.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-fg)] transition hover:border-[color-mix(in_oklab,var(--color-accent)_40%,var(--color-border))]"
                    >
                      <FaGithub className="h-4 w-4" aria-hidden /> View on GitHub
                    </a>
                  ) : null}
                  {open.demoUrl ? (
                    <a
                      href={open.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--color-accent)_45%,transparent)] bg-[color:color-mix(in_oklab,var(--color-accent)_16%,transparent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-fg)]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden /> Live demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
