import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `FinanceWidget3`, shown by its frame while `pending`. */
export function FinanceWidget3Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end gap-2">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-4 w-24" />
      </div>
      <Skeleton className="h-7 w-full" />
      <div className="grid gap-3">
        {['a', 'b', 'c'].map((id) => (
          <div className="flex justify-between gap-3" key={id}>
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}
