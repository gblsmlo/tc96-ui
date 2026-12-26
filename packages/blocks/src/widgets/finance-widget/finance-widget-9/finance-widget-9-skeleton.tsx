import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `FinanceWidget9`, shown by its frame while `pending`. */
export function FinanceWidget9Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-2">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-6 w-48" />
      </div>
      <Skeleton className="h-40 w-full" />
    </div>
  )
}
