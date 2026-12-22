import { cn } from '@tc96/utils'
import { KpiSkeleton, TableSkeleton } from '../shared/dashboard-skeleton-parts'

/** Loading placeholder of Dashboard4. */
export function Dashboard4Skeleton({
  className,
  label,
  title,
}: Readonly<{
  /** Extra classes merged onto the root element. */
  className?: string
  /** Accessible name of the element. */
  label: string
  /** Heading of the dashboard, for screen readers. */
  title: string
}>) {
  return (
    <section
      aria-busy="true"
      aria-label={label}
      className={cn('grid gap-4', className)}
    >
      <h2 className="sr-only">{title}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <KpiSkeleton />
        <KpiSkeleton />
        <KpiSkeleton />
      </div>
      <TableSkeleton rows={8} />
    </section>
  )
}
