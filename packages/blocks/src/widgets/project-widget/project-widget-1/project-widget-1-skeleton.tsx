import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the badge, the author and the lines of the update. */
export function ProjectWidget1Skeleton() {
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="size-6 rounded-full" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div className="grid gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <Skeleton className="h-16 w-full rounded-lg" />
    </div>
  )
}
