import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder tiles of `RecordSummary1`. */
export function RecordSummary1Skeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {['a', 'b', 'c', 'd', 'e', 'f'].map((id) => (
        <div className="grid gap-2 rounded-lg bg-muted/50 p-4" key={id}>
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-5 w-32" />
        </div>
      ))}
    </div>
  )
}
