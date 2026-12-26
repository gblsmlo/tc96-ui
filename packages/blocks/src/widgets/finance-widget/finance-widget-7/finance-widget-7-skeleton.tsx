import { Skeleton } from '@tc96/primitives/skeleton'
import { WidgetSkeleton } from '../../shared/load-state'

/** Loading placeholder of `FinanceWidget7`, with `aria-busy`. */
export function FinanceWidget7Skeleton({
  label,
}: Readonly<{
  /** Accessible name of the busy region. */
  label: string
}>) {
  return (
    <WidgetSkeleton className="grid" label={label}>
      <div className="grid grid-cols-4 gap-4 px-2.5 py-3">
        {['name', 'status', 'price', 'change'].map((id) => (
          <Skeleton className="h-3.5 w-16" key={id} />
        ))}
      </div>
      <div className="divide-y rounded-xl bg-muted px-2.5">
        {['a', 'b', 'c', 'd', 'e'].map((id) => (
          <div className="grid grid-cols-4 items-center gap-4 py-2" key={id}>
            <div className="flex items-center gap-3">
              <Skeleton className="size-6 shrink-0 rounded-md" />
              <Skeleton className="h-4 w-24" />
            </div>
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="ms-auto h-4 w-20" />
            <Skeleton className="ms-auto h-4 w-14" />
          </div>
        ))}
      </div>
    </WidgetSkeleton>
  )
}
