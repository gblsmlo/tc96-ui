import { RowsSkeleton, WidgetSkeleton } from '../../shared/load-state'

/** Loading placeholder of `RevenueWidget1`, with `aria-busy`. */
export function RevenueWidget1Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the busy region. */
  label: string
}>) {
  return (
    <WidgetSkeleton label={label}>
      <RowsSkeleton count={5} />
    </WidgetSkeleton>
  )
}
