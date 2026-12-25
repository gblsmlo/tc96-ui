import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `FinanceWidget2`, shown by its frame while `pending`. */
export function FinanceWidget2Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="flex gap-4">
        {['a', 'b', 'c'].map((id) => (
          <div className="grid flex-1 gap-1.5" key={id}>
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-6 w-20" />
          </div>
        ))}
      </div>
      <Skeleton className="h-40 w-full" />
    </div>
  )
}
