import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `GamificationWidget1`, shown by its frame while `pending`. */
export function GamificationWidget1Skeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {['a', 'b', 'c', 'd', 'e', 'f'].map((id) => (
        <div className="grid justify-items-center gap-2" key={id}>
          <Skeleton className="size-12 rounded-full" />
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
  )
}
