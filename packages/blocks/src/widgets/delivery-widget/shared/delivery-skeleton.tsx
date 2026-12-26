import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `DeliveryCard`, shown by its `Widget` while `pending`. */
export function DeliverySkeleton() {
  return (
    <div className="grid gap-4">
      {['a', 'b', 'c'].map((id) => (
        <Skeleton className="h-5 w-56" key={id} />
      ))}
      <Skeleton className="h-12 w-full" />
    </div>
  )
}
