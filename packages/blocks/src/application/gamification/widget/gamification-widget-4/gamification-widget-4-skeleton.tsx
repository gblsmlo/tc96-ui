import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `GamificationWidget4`, shown by its frame while `pending`. */
export function GamificationWidget4Skeleton() {
  return (
    <>
      <Skeleton className="size-10 rounded-full" />
      <div className="grid flex-1 gap-1.5">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-2 w-full rounded-full" />
      </div>
      <Skeleton className="h-7 w-12 rounded-full" />
    </>
  )
}
