import { ListRowsSkeleton, ListSkeleton } from '../shared/list-load-state'

/** Loading placeholder of `List5`, with `aria-busy`. */
export function List5Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the busy region. */
  label: string
}>) {
  return (
    <ListSkeleton label={label}>
      <ListRowsSkeleton count={4} end="icon" />
    </ListSkeleton>
  )
}
