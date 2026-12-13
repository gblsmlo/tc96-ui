import { ListRowsSkeleton, ListSkeleton } from '../shared/list-load-state'

/** Loading placeholder of `List3`, with `aria-busy`. */
export function List3Skeleton({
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
