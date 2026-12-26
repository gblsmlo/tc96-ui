import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the columns. */
export function FinanceWidget15Skeleton() {
  return (
    <div className="grid gap-4">
      <div className="flex gap-4">
        <Skeleton className="h-40 flex-1" />
        <Skeleton className="h-40 flex-1" />
      </div>
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
