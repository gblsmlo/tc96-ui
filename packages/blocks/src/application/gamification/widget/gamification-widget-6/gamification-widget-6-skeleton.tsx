import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `GamificationWidget6`, shown by its frame while `pending`. */
export function GamificationWidget6Skeleton() {
  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <Skeleton className="h-10 w-24" />
      </div>
      <div className="grid grid-cols-7 gap-2">
        {['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((id) => (
          <Skeleton className="size-8 rounded-full" key={id} />
        ))}
      </div>
    </div>
  )
}
