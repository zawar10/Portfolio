import { cn } from '../../utils/cn'

export function SectionTitle({
  kicker,
  title,
  description,
  align = 'left',
}: {
  kicker: string
  title: string
  description?: string
  align?: 'left' | 'center'
}) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
      )}
    >
      <p className="mb-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
        {kicker}
      </p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-[var(--color-fg)] md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-pretty text-base text-[var(--color-muted)] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}
