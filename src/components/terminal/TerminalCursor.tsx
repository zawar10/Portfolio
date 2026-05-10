export function TerminalCursor({
  tone = 'emerald',
  className,
}: {
  tone?: 'emerald' | 'slate'
  className?: string
}) {
  const color =
    tone === 'emerald'
      ? 'bg-[var(--color-accent)] shadow-[0_0_14px_oklch(0.78_0.15_165/0.55)]'
      : 'bg-[var(--color-muted)]'
  return (
    <span
      aria-hidden
      className={`inline-block h-[1em] w-[0.62em] align-[-0.12em] ${color} terminal-cursor-blink rounded-sm ${className ?? ''}`}
    />
  )
}
