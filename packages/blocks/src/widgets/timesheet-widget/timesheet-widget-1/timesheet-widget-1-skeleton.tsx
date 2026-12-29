import { Skeleton } from '@tc96/primitives/skeleton'

const days = ['a', 'b', 'c', 'd', 'e', 'f', 'g']

/** Placeholder of the field, the days and the entries. */
export function TimesheetWidget1Skeleton() {
  return (
    <div className="grid gap-5">
      <Skeleton className="h-17.5 w-full" />
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => (
          <Skeleton className="mx-auto h-24 w-8 max-w-full" key={day} />
        ))}
      </div>
      <div className="grid gap-3">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  )
}
