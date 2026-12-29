export interface PinnedRowsInput {
  /** Pinned cards, which take the first cells of the grid. */
  count: number
  columns: number
  /** Heights of the grid rows, in order. */
  rowHeights: readonly number[]
  gap: number
  paddingTop: number
  viewportHeight: number
}

export interface PinnedRows {
  /** Per pinned card, its distance from the top of the viewport while the others scroll, or `null` for a card that scrolls with them. */
  tops: (number | null)[]
  /** Height the fixed rows cover, `0` without one. */
  coveredHeight: number
}

/** Where each pinned card stops. A row stays fixed only while the fixed rows cover at most half of the viewport, so the other cards can always be reached. */
export function pinnedRows({
  columns,
  count,
  gap,
  paddingTop,
  rowHeights,
  viewportHeight,
}: PinnedRowsInput): PinnedRows {
  const rowTops: number[] = []
  let top = paddingTop
  let coveredHeight = 0
  for (const height of rowHeights.slice(0, Math.ceil(count / columns))) {
    if (top + height > viewportHeight / 2) break
    rowTops.push(top)
    coveredHeight = top + height
    top += height + gap
  }
  return {
    coveredHeight,
    tops: Array.from(
      { length: count },
      (_, index) => rowTops[Math.floor(index / columns)] ?? null,
    ),
  }
}
