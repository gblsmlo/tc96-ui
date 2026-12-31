import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `MeetingCards`, shown by a `Widget` while `pending`. */
export function MeetingsSkeleton() {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(20rem,100%),1fr))] gap-4">
      {['a', 'b'].map((id) => (
        <div className="grid gap-3" key={id}>
          <Skeleton className="h-5 w-48 max-w-full" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-5 w-36" />
        </div>
      ))}
    </div>
  )
}
