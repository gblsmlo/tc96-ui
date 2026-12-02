import { DataCollectionRowsSkeleton } from '../../shared/collection/data-collection-load-state'

/** Loading placeholder of `Documents5`, shown while `pending`; renders the shape of its content with no data. */
export function Documents5Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
}>) {
  return (
    <DataCollectionRowsSkeleton
      cells={[
        ['name', 'title'],
        ['type', 'text'],
        ['owner', 'avatar'],
        ['updated', 'text'],
        ['size', 'text'],
      ]}
      grid="grid-cols-[3fr_1fr_1.5fr_1fr_1fr]"
      label={label}
    />
  )
}
