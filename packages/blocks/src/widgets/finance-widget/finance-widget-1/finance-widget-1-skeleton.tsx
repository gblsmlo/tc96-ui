import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `FinanceWidget1`, shown by its frame while `pending`. */
export function FinanceWidget1Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end gap-2">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="grid gap-4">
        {['a', 'b', 'c', 'd'].map((id) => (
          <div className="grid gap-2" key={id}>
            <div className="flex justify-between gap-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
