import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

export function TerminalChrome({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="flex items-center justify-between rounded-t-xl border border-b-0 border-[color:color-mix(in_oklab,var(--color-border)_80%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_88%,transparent)] px-4 py-2 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" aria-hidden />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" aria-hidden />
      </div>
      <div className="truncate text-xs font-medium text-[var(--color-muted)]">
        <span className="mr-2 text-[color-mix(in_oklab,var(--color-muted)_70%,var(--color-fg))]">
          {title}
        </span>
        {subtitle ? (
          <span className="font-mono text-[11px] text-[var(--color-muted)]">
            {subtitle}
          </span>
        ) : null}
      </div>
      <div className="w-10" aria-hidden />
    </div>
  )
}

export function TerminalBody({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-b-xl border border-t-0 border-[color:color-mix(in_oklab,var(--color-border)_80%,transparent)] bg-[color:color-mix(in_oklab,var(--color-surface-elevated)_65%,transparent)] p-4 font-mono text-[13px] leading-relaxed text-[var(--color-fg)] shadow-[0_30px_90px_-40px_rgba(0,0,0,0.55)] backdrop-blur-xl',
        className,
      )}
    >
      {children}
    </div>
  )
}
