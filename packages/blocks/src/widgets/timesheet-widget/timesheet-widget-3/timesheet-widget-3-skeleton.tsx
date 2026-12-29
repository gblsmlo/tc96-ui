import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the total, the field and the days. */
export function TimesheetWidget3Skeleton() {
  return (
    <div className="grid gap-3">
      <Skeleton className="h-7 w-40 max-w-full" />
      <Skeleton className="h-2 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  )
}
