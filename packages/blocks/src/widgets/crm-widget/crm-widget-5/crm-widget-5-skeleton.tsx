import { Card, CardPanel } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { WidgetSkeleton } from '../../shared/load-state'

/** Loading placeholder of `CrmWidget5`, shaped like its loaded content. Rendered by the block while `pending`; it never fetches. */
export function CrmWidget5Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <WidgetSkeleton label={label}>
      <Card density="medium">
        <CardPanel className="grid gap-5">
          <div className="flex items-start gap-4">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
          <Skeleton className="h-16 w-full" />
          {['a', 'b', 'c'].map((id) => (
            <Skeleton className="h-9 w-full" key={id} />
          ))}
          <Skeleton className="h-9 w-full" />
        </CardPanel>
      </Card>
    </WidgetSkeleton>
  )
}
