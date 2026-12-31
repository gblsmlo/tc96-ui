'use client'

import { type RefObject, useLayoutEffect } from 'react'

/** Keeps the pinned area at the top of its scroll box only while it covers at most half of it, so the other cards can always be reached, and measures again when either changes size. */
export function usePinnedArea(
  areaRef: RefObject<HTMLDivElement | null>,
  active: boolean,
): void {
  useLayoutEffect(() => {
    const area = areaRef.current
    const viewport = area?.closest<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    )
    if (!active || !area || !viewport) return

    const measure = () => {
      const height = area.offsetHeight
      const fixed = height <= viewport.clientHeight / 2
      area.toggleAttribute('data-fixed', fixed)
      viewport.style.scrollPaddingTop = fixed ? `${height}px` : ''
    }

    measure()
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(area)
    observer?.observe(viewport)
    return () => {
      observer?.disconnect()
      viewport.style.scrollPaddingTop = ''
    }
  }, [active, areaRef])
}
