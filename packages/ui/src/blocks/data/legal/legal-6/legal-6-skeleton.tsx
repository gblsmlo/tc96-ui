import { DataCollectionRowsSkeleton } from '../../shared/collection/data-collection-load-state'

export function Legal6Skeleton({ label }: Readonly<{ label: string }>) {
  return (
    <DataCollectionRowsSkeleton
      cells={[
        ['deadline', 'title'],
        ['client', 'text'],
        ['internalDate', 'text'],
        ['fatalDate', 'text'],
        ['daysLeft', 'text'],
        ['status', 'text'],
        ['owner', 'avatar'],
      ]}
      grid="grid-cols-[3fr_2fr_1fr_1fr_1fr_1fr_1.5fr]"
      label={label}
    />
  )
}
