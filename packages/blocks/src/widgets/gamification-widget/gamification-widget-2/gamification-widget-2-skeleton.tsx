import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `GamificationWidget2`, shown by its frame while `pending`. */
export function GamificationWidget2Skeleton() {
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
      <Skeleton className="size-28 rounded-full" />
      <div className="grid w-full flex-1 gap-3">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-2 w-full rounded-full" />
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  )
}
