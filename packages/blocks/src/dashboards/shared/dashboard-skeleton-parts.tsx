import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { Skeleton } from '@tc96/primitives/skeleton'

const rowKeys = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight']

/** Loading placeholder of one KPI card. */
export function KpiSkeleton() {
  return (
    <Widget density="medium">
      <div className="grid gap-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-3 w-16" />
      </div>
    </Widget>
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
    <Widget density="medium" className={className}>
      <Skeleton className="h-5 w-40" />
      <Skeleton style={{ height }} />
    </Widget>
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
    <Widget density="medium" className={className}>
      <div className="grid gap-3">
        <Skeleton className="h-5 w-40" />
        {rowKeys.slice(0, rows).map((key) => (
          <Skeleton className="h-8" key={key} />
        ))}
      </div>
    </Widget>
  )
}
