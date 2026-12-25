import { RowsSkeleton, WidgetSkeleton } from '../../shared/load-state'

/** Loading placeholder of `KpiWidget1`, with `aria-busy`. */
export function KpiWidget1Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the busy region. */
  label: string
}>) {
  return (
    <WidgetSkeleton label={label}>
      <RowsSkeleton count={4} />
    </WidgetSkeleton>
  )
}
