import { startTransition, useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { TerminalCursor } from './TerminalCursor'

export function Typewriter({
  text,
  speed = 28,
  className,
  prefix = '',
}: {
  text: string
  speed?: number
  className?: string
  prefix?: string
}) {
  const reduce = usePrefersReducedMotion()
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (reduce) return undefined

    startTransition(() => {
      setIdx(0)
    })
    const interval = window.setInterval(() => {
      setIdx((n) => {
        if (n >= text.length) {
          window.clearInterval(interval)
          return n
        }
        return n + 1
      })
    }, speed)

    return () => window.clearInterval(interval)
  }, [text, speed, reduce])

  const shownLen = reduce ? text.length : idx

  return (
    <span className={className}>
      {prefix}
      {text.slice(0, shownLen)}
      <TerminalCursor className="ml-0.5" />
    </span>
  )
}
