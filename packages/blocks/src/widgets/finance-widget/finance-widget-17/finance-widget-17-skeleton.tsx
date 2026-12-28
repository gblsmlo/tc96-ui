import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the price, the meter, the two figures and the buttons. */
export function FinanceWidget17Skeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-10 w-48 max-w-full" />
      <Skeleton className="h-2 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
