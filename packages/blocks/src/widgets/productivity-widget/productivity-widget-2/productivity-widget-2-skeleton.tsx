import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `ProductivityWidget2`, shown by its frame while `pending`. */
export function ProductivityWidget2Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="grid gap-2.5">
        {['a', 'b', 'c', 'd'].map((id) => (
          <div className="flex items-center gap-2.5" key={id}>
            <Skeleton className="size-4" />
            <Skeleton className="h-4 w-40" />
          </div>
        ))}
      </div>
      <Skeleton className="h-2 w-full rounded-full" />
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-8 w-24 rounded-full" />
        <Skeleton className="h-5 w-28" />
      </div>
    </div>
  )
}
