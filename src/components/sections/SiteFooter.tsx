import { motion } from 'framer-motion'
import { Mail, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FaReact } from 'react-icons/fa'
import { SiVite } from 'react-icons/si'
import { profile, socialLinks } from '../../data/profile'

export function SiteFooter() {
  const year = new Date().getFullYear()

  const links = [
    {
      icon: FaGithub,
      href: socialLinks.github,
      label: 'GitHub profile',
      external: true as const,
    },
    {
      icon: FaLinkedin,
      href: socialLinks.linkedin,
      label: 'LinkedIn profile',
      external: true as const,
    },
    {
      icon: Mail,
      href: socialLinks.email,
      label: 'Email',
      external: false as const,
    },
  ]

  return (
    <footer className="border-t border-[color-mix(in_oklab,var(--color-border)_55%,transparent)] py-14">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[color:color-mix(in_oklab,var(--color-accent)_20%,transparent)] ring-1 ring-[color-mix(in_oklab,var(--color-accent)_40%,transparent)]">
                <Sparkles className="h-5 w-5 text-[var(--color-accent)]" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--color-fg)]">{profile.name}</p>
                <p className="text-xs text-[var(--color-muted)]">
                  Software Engineering · Lahore/Kasur, PK
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-[var(--color-muted)]">
              Built with React + Vite + Tailwind + Motion—deployed for speed, crafted for clarity.
            </p>
            <div className="mt-5 flex flex-wrap gap-6 text-[var(--color-muted)]">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                <FaReact className="h-4 w-4 text-[var(--color-accent)]" aria-hidden /> React
              </span>
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                <SiVite className="h-4 w-4 text-[var(--color-accent)]" aria-hidden /> Vite
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            {links.map(({ icon: Icon, href, label, external }) => (
              <motion.a
                key={label}
                href={href}
                {...(external
                  ? ({ target: '_blank', rel: 'noreferrer' } as const)
                  : {})}
                whileHover={{ y: -2 }}
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] text-[var(--color-fg)] transition hover:border-[color-mix(in_oklab,var(--color-accent)_40%,var(--color-border))]"
              >
                <Icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-[color:color-mix(in_oklab,var(--color-border)_55%,transparent)] pt-8 text-center text-[11px] font-mono text-[var(--color-muted)] lg:text-left">
          © {year} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
