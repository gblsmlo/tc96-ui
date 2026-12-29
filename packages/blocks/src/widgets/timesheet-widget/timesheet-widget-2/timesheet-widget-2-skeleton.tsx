import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the heading and the rows of the week. */
export function TimesheetWidget2Skeleton() {
  return (
    <div className="grid">
      <div className="flex justify-between gap-4 px-2.5 py-3">
        <Skeleton className="h-3.5 w-16" />
        <Skeleton className="h-3.5 w-1/2" />
      </div>
      <div className="divide-y rounded-xl bg-muted px-2.5">
        {['a', 'b', 'c', 'd'].map((row) => (
          <div
            className="flex h-14 items-center justify-between gap-4"
            key={row}
          >
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  )
}
