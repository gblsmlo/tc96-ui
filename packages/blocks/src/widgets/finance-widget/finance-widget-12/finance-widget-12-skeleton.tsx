import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the total and of the stack. */
export function FinanceWidget12Skeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-10 w-40 max-w-full" />
      <div className="grid gap-1">
        <Skeleton className="h-36 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-11 w-full" />
      </div>
    </div>
  )
}
