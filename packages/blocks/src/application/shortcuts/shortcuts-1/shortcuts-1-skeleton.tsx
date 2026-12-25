import { Card } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { SectionSkeleton } from '../../shared/load-state'

/** Loading placeholder of `Shortcuts1`, shaped like its loaded content. Rendered by the block while `pending`; it never fetches. */
export function Shortcuts1Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <SectionSkeleton label={label}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {['a', 'b', 'c', 'd'].map((id) => (
          <Card key={id}>
            <div className="flex flex-col gap-3 p-5">
              <Skeleton className="size-9 rounded-lg" />
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-4 w-full" />
            </div>
          </Card>
        ))}
      </div>
    </SectionSkeleton>
  )
}
