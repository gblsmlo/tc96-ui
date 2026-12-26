import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `FinanceWidget8`, shown by its frame while `pending`. */
export function FinanceWidget8Skeleton() {
  return (
    <div className="grid gap-5">
      <Skeleton className="size-9 rounded-lg" />
      <div className="grid gap-3">
        <Skeleton className="h-4 w-24" />
        <div className="grid gap-1.5">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>
    </div>
  )
}
