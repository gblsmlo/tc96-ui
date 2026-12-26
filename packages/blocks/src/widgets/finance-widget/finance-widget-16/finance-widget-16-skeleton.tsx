import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the expense and of the answers. */
export function FinanceWidget16Skeleton() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Skeleton className="h-10 w-36 max-w-full" />
        <Skeleton className="h-4 w-48 max-w-full" />
      </div>
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
