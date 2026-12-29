import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { Skeleton } from '@tc96/primitives/skeleton'

const cards = ['cash', 'receivables', 'payables', 'result']

export function FinanceStats1Skeleton({
  className,
  label,
}: Readonly<{ className: string; label: string }>) {
  return (
    <output aria-busy="true" aria-label={label} className={className}>
      {cards.map((card) => (
        <Widget density="compact" key={card} render={<div />}>
          <div className="flex items-start justify-between gap-3">
            <div className="grid gap-1">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-7.5 w-32" />
            </div>
            <Skeleton className="size-9 rounded-lg" />
          </div>
          <div className="grid min-h-20 content-between gap-3">
            <Skeleton className="h-5 w-28" />
            <Skeleton className="h-12" />
          </div>
        </Widget>
      ))}
    </output>
  )
}
