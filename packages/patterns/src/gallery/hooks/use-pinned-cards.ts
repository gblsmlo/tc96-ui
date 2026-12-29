'use client'

import { type RefObject, useLayoutEffect } from 'react'
import { pinnedRows } from '../lib/pinned-rows'

const pixels = (value: string) => Number.parseFloat(value) || 0

const tracks = (value: string) =>
  value
    .split(' ')
    .map(pixels)
    .filter((size) => size > 0)

/** Fixes the first `count` cards of the grid at the place they have in it, and measures again when the grid or its viewport changes size. */
export function usePinnedCards(
  gridRef: RefObject<HTMLDivElement | null>,
  count: number,
): void {
  useLayoutEffect(() => {
    const grid = gridRef.current
    const viewport = grid?.closest<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    )
    if (!grid || !viewport || count === 0) return

    const measure = () => {
      const style = getComputedStyle(grid)
      const { coveredHeight, tops } = pinnedRows({
        columns: Math.max(1, tracks(style.gridTemplateColumns).length),
        count,
        gap: pixels(style.rowGap),
        paddingTop: pixels(style.paddingTop),
        rowHeights: tracks(style.gridTemplateRows),
        viewportHeight: viewport.clientHeight,
      })
      tops.forEach((top, index) => {
        const card = grid.children[index]
        if (!(card instanceof HTMLElement)) return
        card.toggleAttribute('data-fixed', top !== null)
        card.style.top = top === null ? '' : `${top}px`
      })
      viewport.style.scrollPaddingTop = `${coveredHeight}px`
    }

    measure()
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    observer?.observe(grid)
    observer?.observe(viewport)
    return () => {
      observer?.disconnect()
      viewport.style.scrollPaddingTop = ''
    }
  }, [count, gridRef])
}
