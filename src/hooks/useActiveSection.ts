import { useEffect, useState } from 'react'

export function useActiveSection<T extends string>(
  sectionIds: readonly T[],
  fallbackId: T,
): T {
  const [activeId, setActiveId] = useState<T>(fallbackId)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (!visible.length) return
        visible.sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        const next = visible[0]?.target.id
        if (next) setActiveId(next as T)
      },
      {
        threshold: [0.15, 0.35, 0.55],
        rootMargin: '-12% 0px -52% 0px',
      },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}
