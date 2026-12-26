import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `FinanceWidget2`, shown by its frame while `pending`. */
export function FinanceWidget2Skeleton() {
  return (
    <div className="grid gap-5">
      <Skeleton className="h-10 w-40 max-w-full" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="mx-auto h-4 w-48 max-w-full" />
    </div>
  )
}
