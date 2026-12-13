import { ListRowsSkeleton, ListSkeleton } from '../shared/list-load-state'

/** Loading placeholder of `List4`, with `aria-busy`. */
export function List4Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the busy region. */
  label: string
}>) {
  return (
    <ListSkeleton label={label}>
      <ListRowsSkeleton count={4} end="button" />
    </ListSkeleton>
  )
}
