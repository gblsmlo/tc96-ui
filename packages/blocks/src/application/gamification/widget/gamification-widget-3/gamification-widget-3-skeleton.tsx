import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `GamificationWidget3`, shown by its frame while `pending`. */
export function GamificationWidget3Skeleton() {
  return (
    <>
      <div className="flex gap-2">
        <Skeleton className="h-7 w-24 rounded-full" />
        <Skeleton className="h-7 w-24 rounded-full" />
      </div>
      <Skeleton className="h-7 w-16 rounded-full" />
    </>
  )
}
