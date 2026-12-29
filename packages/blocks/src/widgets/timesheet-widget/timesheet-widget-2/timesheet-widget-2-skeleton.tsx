import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder of the rows of the week. */
export function TimesheetWidget2Skeleton() {
  return (
    <div className="grid gap-4">
      {['a', 'b', 'c', 'd'].map((row) => (
        <Skeleton className="h-9 w-full" key={row} />
      ))}
    </div>
  )
}
