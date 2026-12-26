import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the progress, the amount and the slider. */
export function FinanceWidget13Skeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-1.5 w-full" />
      <div className="grid gap-2">
        <Skeleton className="h-10 w-40 max-w-full" />
        <Skeleton className="h-4 w-56 max-w-full" />
      </div>
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
