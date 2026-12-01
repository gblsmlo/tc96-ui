import {
  DataCollectionRowsSkeleton,
  type DataCollectionSkeletonColumns,
} from '../shared/collection/data-collection-load-state'

const grids = [
  'grid-cols-[3fr]',
  'grid-cols-[3fr_2fr]',
  'grid-cols-[3fr_2fr_2fr]',
  'grid-cols-[3fr_2fr_2fr_1.5fr]',
  'grid-cols-[3fr_2fr_2fr_1.5fr_1.5fr]',
  'grid-cols-[3fr_2fr_2fr_1.5fr_1.5fr_1.5fr]',
] as const

export function FinanceSkeleton({
  cells,
  label,
}: Readonly<{ cells: DataCollectionSkeletonColumns; label: string }>) {
  const shown = cells.slice(0, grids.length)
  return (
    <DataCollectionRowsSkeleton
      cells={shown}
      grid={grids[Math.max(shown.length, 1) - 1] ?? grids[0]}
      label={label}
    />
  )
}
