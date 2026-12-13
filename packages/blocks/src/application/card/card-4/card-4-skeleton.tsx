import { Card } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { CardSkeleton } from '../shared/card-load-state'

/** Loading placeholder of `Card4`, shaped like its loaded content. Rendered by the block while `pending`; it never fetches. */
export function Card4Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <CardSkeleton label={label}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {['a', 'b', 'c'].map((id) => (
          <Card key={id}>
            <div className="grid gap-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-5 w-40" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-6 w-14 rounded-full" />
              </div>
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-8 w-16" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </CardSkeleton>
  )
}
