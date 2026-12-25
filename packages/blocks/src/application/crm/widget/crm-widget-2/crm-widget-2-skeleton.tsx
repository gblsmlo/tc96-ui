import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `CrmWidget2`, shown by its frame while `pending`. */
export function CrmWidget2Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="flex items-start gap-3">
        <Skeleton className="size-12 rounded-full" />
        <div className="grid flex-1 gap-1.5">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-40" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {['a', 'b', 'c'].map((id) => (
          <Skeleton className="h-8 w-24" key={id} />
        ))}
      </div>
      <div className="grid gap-4">
        {['a', 'b', 'c'].map((id) => (
          <div className="flex items-center gap-3" key={id}>
            <Skeleton className="size-8 rounded-full" />
            <div className="grid flex-1 gap-1.5">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}
