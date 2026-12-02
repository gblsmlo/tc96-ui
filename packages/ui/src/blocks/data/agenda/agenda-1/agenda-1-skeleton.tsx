import { DataCollectionRowsSkeleton } from '../../shared/collection/data-collection-load-state'

/** Loading placeholder of `Agenda1`, shown while `pending`; renders the shape of its content with no data. */
export function Agenda1Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
}>) {
  return (
    <DataCollectionRowsSkeleton
      cells={[
        ['title', 'title'],
        ['kind', 'badge'],
        ['when', 'text'],
        ['modality', 'badge'],
        ['location', 'text'],
        ['owner', 'avatar'],
      ]}
      grid="grid-cols-[3fr_1.5fr_2fr_1.5fr_2fr_1.5fr]"
      label={label}
    />
  )
}
