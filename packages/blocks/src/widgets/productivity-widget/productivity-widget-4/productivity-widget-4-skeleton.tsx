import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `ProductivityWidget4`, shown by its frame while `pending`. */
export function ProductivityWidget4Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-1.5">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-5 w-48" />
      </div>
      <Skeleton className="h-12 w-full" />
      <div className="flex justify-between gap-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="size-10" />
      </div>
    </div>
  )
}
