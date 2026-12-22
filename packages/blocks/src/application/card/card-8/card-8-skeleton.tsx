import { Card, CardPanel } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { CardSkeleton } from '../shared/card-load-state'

/** Loading placeholder of `Card8`, shaped like its loaded content. Rendered by the block while `pending`; it never fetches. */
export function Card8Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <CardSkeleton label={label}>
      <div className="grid gap-4 md:grid-cols-2">
        {['a', 'b'].map((id) => (
          <Card density="medium" key={id}>
            <CardPanel className="grid gap-3">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-5 w-36" />
            </CardPanel>
          </Card>
        ))}
      </div>
    </CardSkeleton>
  )
}
