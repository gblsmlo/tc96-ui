import { CardPanel } from '@tc96/primitives/card'
import { WidgetShell } from '@tc96/patterns/widgets/shared/widget-shell'
import { Skeleton } from '@tc96/primitives/skeleton'

const rowKeys = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight']

/** Loading placeholder of one KPI card. */
export function KpiSkeleton() {
  return (
    <WidgetShell density="medium">
      <CardPanel className="grid gap-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-3 w-16" />
      </CardPanel>
    </WidgetShell>
  )
}

/** Loading placeholder of one panel. */
export function PanelSkeleton({
  className,
  height = 220,
}: Readonly<{
  /** Extra classes merged onto the root element. */
  className?: string
  /** Height of the chart area in pixels. */
  height?: number
}>) {
  return (
    <WidgetShell density="medium" className={className}>
      <CardPanel className="grid gap-4">
        <Skeleton className="h-5 w-40" />
        <Skeleton style={{ height }} />
      </CardPanel>
    </WidgetShell>
  )
}

/** Loading placeholder of one table. */
export function TableSkeleton({
  className,
  rows = 5,
}: Readonly<{
  /** Extra classes merged onto the root element. */
  className?: string
  /** Number of placeholder rows. */
  rows?: number
}>) {
  return (
    <WidgetShell density="medium" className={className}>
      <CardPanel className="grid gap-3">
        <Skeleton className="h-5 w-40" />
        {rowKeys.slice(0, rows).map((key) => (
          <Skeleton className="h-8" key={key} />
        ))}
      </CardPanel>
    </WidgetShell>
  )
}
