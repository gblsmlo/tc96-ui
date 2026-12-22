import { Card, CardPanel } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { CardSkeleton } from '../shared/card-load-state'

/** Loading placeholder of `Card9`, shaped like its loaded content. Rendered by the block while `pending`; it never fetches. */
export function Card9Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <CardSkeleton label={label}>
      <Card density="medium">
        <CardPanel className="grid gap-4">
          <Skeleton className="h-5 w-40" />
          {['a', 'b', 'c'].map((id) => (
            <Skeleton className="h-5 w-56" key={id} />
          ))}
          <Skeleton className="h-12 w-full" />
        </CardPanel>
      </Card>
    </CardSkeleton>
  )
}
