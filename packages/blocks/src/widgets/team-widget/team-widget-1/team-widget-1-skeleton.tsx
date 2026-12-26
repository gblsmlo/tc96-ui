import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `TeamWidget1`, shown by its card while `pending`. */
export function TeamWidget1Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-col items-center gap-3">
        <Skeleton className="size-12 rounded-full" />
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted px-4 py-3">
        {['a', 'b', 'c'].map((id) => (
          <div className="flex flex-col items-center gap-1" key={id}>
            <Skeleton className="h-5 w-10" />
            <Skeleton className="h-3 w-14" />
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-8 flex-1" />
        <Skeleton className="h-8 flex-1" />
      </div>
    </div>
  )
}
