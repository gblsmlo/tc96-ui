import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `GamificationWidget5`, shown by its frame while `pending`. */
export function GamificationWidget5Skeleton() {
  return (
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
  )
}
