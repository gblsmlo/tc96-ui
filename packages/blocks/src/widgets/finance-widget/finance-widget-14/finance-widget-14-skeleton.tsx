import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the payment and of the people. */
export function FinanceWidget14Skeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-10 w-48 max-w-full" />
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
