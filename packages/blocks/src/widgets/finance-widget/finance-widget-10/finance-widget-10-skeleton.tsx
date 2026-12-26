import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `FinanceWidget10`, shown by its frame while `pending`. */
export function FinanceWidget10Skeleton() {
  return (
    <div className="grid gap-4">
      {['a', 'b', 'c'].map((id) => (
        <div className="flex items-center gap-3" key={id}>
          <Skeleton className="size-9 shrink-0 rounded-lg" />
          <div className="grid flex-1 gap-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  )
}
