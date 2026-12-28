import { cn } from '@tc96/utils'
import {
  KpiSkeleton,
  PanelSkeleton,
  TableSkeleton,
} from '../../shared/dashboard-skeleton-parts'

/** Loading placeholder of AgentDashboard1. */
export function AgentDashboard1Skeleton({
  className,
  label,
  title,
}: Readonly<{
  /** Extra classes merged onto the root element. */
  className?: string
  /** Accessible name of the element. */
  label: string
  /** Title of the dashboard, kept while it loads. */
  title: string
}>) {
  return (
    <section
      aria-busy="true"
      aria-label={label}
      className={cn('grid gap-4', className)}
    >
      <h2 className="font-semibold text-lg">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiSkeleton />
        <KpiSkeleton />
        <KpiSkeleton />
        <KpiSkeleton />
      </div>
      <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <PanelSkeleton />
        <PanelSkeleton />
      </div>
      <TableSkeleton />
    </section>
  )
}
