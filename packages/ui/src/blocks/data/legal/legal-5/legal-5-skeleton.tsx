import { DataCollectionRowsSkeleton } from '../../shared/collection/data-collection-load-state'

export function Legal5Skeleton({ label }: Readonly<{ label: string }>) {
  return (
    <DataCollectionRowsSkeleton
      cells={[
        ['title', 'text'],
        ['clients', 'avatar'],
        ['number', 'text'],
        ['phase', 'text'],
        ['deadline', 'text'],
        ['owner', 'avatar'],
      ]}
      grid="grid-cols-[3fr_2fr_2fr_1.5fr_1.5fr_1.5fr]"
      label={label}
    />
  )
}
