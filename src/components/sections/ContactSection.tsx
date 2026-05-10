import { motion } from 'framer-motion'
import { Mail, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { type FormEvent, useState } from 'react'
import { toast } from 'sonner'
import { socialLinks } from '../../data/profile'
import { Reveal } from '../animations/Reveal'
import { SectionTitle } from '../ui/SectionTitle'

const initial = { name: '', email: '', message: '' }

export function ContactSection() {
  const [form, setForm] = useState(initial)
  const [pending, setPending] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in all fields.')
      return
    }
    setPending(true)
    window.setTimeout(() => {
      setPending(false)
      setForm(initial)
      toast.success('Message captured locally — email me to continue the thread.')
    }, 650)
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[color:color-mix(in_oklab,var(--color-border)_55%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_96%,transparent)] py-20 dark:bg-[color:color-mix(in_oklab,var(--color-surface)_90%,black)]"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-14">
        <Reveal>
          <SectionTitle
            kicker="Contact"
            title="Let’s build something resilient and fast."
            description="Reach out for internships, collaborations, or product engineering conversations—I respond promptly."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_440px]">
          <Reveal delay={0.05}>
            <div className="relative overflow-hidden rounded-3xl border border-[color-mix(in_oklab,var(--color-accent)_35%,var(--color-border))] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] p-8 shadow-[0_40px_120px_-60px_oklch(0_0_0/0.55)] backdrop-blur-xl">
              <div className="pointer-events-none absolute inset-0 opacity-75">
                <div className="absolute -left-20 top-[-20%] h-64 w-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-accent)_26%,transparent),transparent_65%)] blur-3xl" />
              </div>
              <div className="relative">
                <form onSubmit={onSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-muted)]"
                    >
                      name
                    </label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      autoComplete="name"
                      className="mt-2 w-full rounded-2xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-4 py-3 font-mono text-sm text-[var(--color-fg)] outline-none ring-0 transition focus:border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-border))] focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-accent)_20%,transparent)]"
                      placeholder="Zawar Ahmed"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-muted)]"
                    >
                      email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      autoComplete="email"
                      className="mt-2 w-full rounded-2xl border border-[color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-4 py-3 font-mono text-sm text-[var(--color-fg)] outline-none ring-0 transition focus:border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-border))] focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-accent)_20%,transparent)]"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-muted)]"
                    >
                      message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      rows={5}
                      className="mt-2 w-full resize-y rounded-2xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_55%,transparent)] px-4 py-3 font-mono text-sm text-[var(--color-fg)] outline-none ring-0 transition focus:border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-border))] focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-accent)_20%,transparent)]"
                      placeholder="Tell me about the problem space, timelines, and goals."
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={pending}
                    whileHover={{ y: pending ? 0 : -2 }}
                    whileTap={{ scale: pending ? 1 : 0.995 }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[color-mix(in_oklab,var(--color-accent)_42%,transparent)] bg-[color:color-mix(in_oklab,var(--color-accent)_18%,transparent)] px-6 py-3 font-semibold text-[var(--color-fg)] shadow-[var(--shadow-glow)] transition hover:bg-[color:color-mix(in_oklab,var(--color-accent)_26%,transparent)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden />
                    {pending ? 'Sending…' : 'Send message'}
                  </motion.button>
                </form>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-6">
              <div className="rounded-3xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_55%,transparent)] p-8 backdrop-blur-md">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  direct_lines
                </p>
                <div className="mt-6 space-y-5 text-sm">
                  <a
                    href={socialLinks.email}
                    className="flex items-start gap-3 rounded-2xl border border-transparent px-2 py-2 transition hover:border-[color-mix(in_oklab,var(--color-accent)_38%,transparent)]"
                  >
                    <Mail className="mt-0.5 h-5 w-5 text-[var(--color-accent)]" aria-hidden />
                    <span className="text-[var(--color-fg)]">zawarahmadd123@gmail.com</span>
                  </a>
                  <div className="flex items-start gap-3 px-2 py-2 text-[var(--color-fg)]">
                    <Phone className="mt-0.5 h-5 w-5 text-[var(--color-accent)]" aria-hidden />
                    <span>{socialLinks.phone}</span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <motion.a
                      href={socialLinks.github}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -3 }}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_58%,transparent)] px-4 py-3 font-semibold text-[var(--color-fg)]"
                    >
                      <FaGithub className="h-5 w-5" aria-hidden /> GitHub
                    </motion.a>
                    <motion.a
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ y: -3 }}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:color-mix(in_oklab,var(--color-border)_75%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface)_58%,transparent)] px-4 py-3 font-semibold text-[var(--color-fg)]"
                    >
                      <FaLinkedin className="h-5 w-5" aria-hidden /> LinkedIn
                    </motion.a>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-[color-mix(in_oklab,var(--color-border)_70%,transparent)] bg-[linear-gradient(130deg,color-mix(in_oklab,var(--color-surface-elevated)_60%,transparent),color-mix(in_oklab,var(--color-accent)_10%,transparent))] p-6 font-mono text-xs leading-relaxed text-[var(--color-muted)]">
                <span className="text-[var(--color-accent)]">tip:</span>{' '}
                mention your stack preference and timeline—helps me tailor a sharper response faster.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
