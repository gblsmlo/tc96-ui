import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the amount and of the bill. */
export function FinanceWidget11Skeleton() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Skeleton className="h-10 w-40 max-w-full" />
        <Skeleton className="h-4 w-48 max-w-full" />
      </div>
      <Skeleton className="h-10 w-full" />
    </div>
  )
}
