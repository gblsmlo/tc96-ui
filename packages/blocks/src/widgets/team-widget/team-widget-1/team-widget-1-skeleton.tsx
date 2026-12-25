import { Skeleton } from '@tc96/primitives/skeleton'
import { WidgetSkeleton } from '../../shared/load-state'

/** Loading placeholder of `TeamWidget1`, shaped like its loaded content. Rendered by the block while `pending`; it never fetches. */
export function TeamWidget1Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <WidgetSkeleton className="grid gap-5 p-6" label={label}>
      <div className="flex flex-col items-center gap-3">
        <Skeleton className="size-12 rounded-full" />
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="grid grid-cols-3 gap-2 border-t pt-4">
        {['a', 'b', 'c'].map((id) => (
          <div className="flex flex-col items-center gap-1" key={id}>
            <Skeleton className="h-5 w-10" />
            <Skeleton className="h-3 w-14" />
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-8 flex-1" />
        <Skeleton className="h-8 flex-1" />
      </div>
    </WidgetSkeleton>
  )
}
