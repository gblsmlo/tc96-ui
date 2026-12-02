import { ListRowsSkeleton, ListSkeleton } from '../shared/list-load-state'

/** Loading placeholder of `List2`, with `aria-busy`. */
export function List2Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the busy region. */
  label: string
}>) {
  return (
    <ListSkeleton label={label}>
      <ListRowsSkeleton count={5} end="amount" />
    </ListSkeleton>
  )
}
