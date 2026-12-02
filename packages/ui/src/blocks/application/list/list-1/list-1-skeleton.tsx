import { ListRowsSkeleton, ListSkeleton } from '../shared/list-load-state'

/** Loading placeholder of `List1`, with `aria-busy`. */
export function List1Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the busy region. */
  label: string
}>) {
  return (
    <ListSkeleton label={label}>
      <ListRowsSkeleton count={4} end="amount" />
    </ListSkeleton>
  )
}
