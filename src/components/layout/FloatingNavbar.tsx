import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { NavId } from '../../types'
import { navLinks } from '../../data/navigation'
import { cn } from '../../utils/cn'
import { useTheme } from '../../hooks/useTheme'

export function FloatingNavbar({ activeId }: { activeId: NavId }) {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  const activeSet = useMemo(() => new Set([activeId]), [activeId])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-6 z-[55] flex justify-center px-4">
      <div className="pointer-events-auto relative w-full max-w-6xl">
        <div className="mx-auto flex items-center gap-4 rounded-full border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_70%,transparent)] px-4 py-2 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-[var(--color-fg)]"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[color:color-mix(in_oklab,var(--color-accent)_22%,transparent)] ring-1 ring-[color-mix(in_oklab,var(--color-accent)_45%,transparent)]">
              <Sparkles className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
            </span>
            <span className="hidden sm:inline tracking-tight">ZA<span className="text-[var(--color-muted)]">.</span></span>
          </a>

          <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = activeSet.has(link.id)
              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  className={cn(
                    'relative rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors',
                    active
                      ? 'text-[var(--color-fg)]'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-fg)]',
                  )}
                  whileHover={{ y: -1 }}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-[color:color-mix(in_oklab,var(--color-accent)_16%,transparent)] ring-1 ring-[color-mix(in_oklab,var(--color-accent)_35%,transparent)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span>{link.label}</span>
                </motion.a>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <button
              type="button"
              onClick={() => toggleTheme()}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--color-border)_85%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] text-[var(--color-fg)] transition hover:border-[color-mix(in_oklab,var(--color-accent)_40%,var(--color-border))]"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden />
              )}
            </button>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color-mix(in_oklab,var(--color-border)_85%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] text-[var(--color-fg)] transition hover:border-[color-mix(in_oklab,var(--color-accent)_40%,var(--color-border))] md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-3 rounded-3xl border border-[color-mix(in_oklab,var(--color-border)_85%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_80%,transparent)] p-4 shadow-xl backdrop-blur-xl md:hidden"
            >
              <nav className="grid gap-1" aria-label="Mobile primary">
                {navLinks.map((link) => {
                  const active = activeSet.has(link.id)
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'rounded-2xl px-3 py-3 text-sm font-semibold uppercase tracking-wide',
                        active
                          ? 'bg-[color:color-mix(in_oklab,var(--color-accent)_14%,transparent)] text-[var(--color-fg)] ring-1 ring-[color-mix(in_oklab,var(--color-accent)_35%,transparent)]'
                          : 'text-[var(--color-muted)]',
                      )}
                    >
                      {link.label}
                    </a>
                  )
                })}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}
