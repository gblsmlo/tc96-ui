import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder rows with an icon, two text lines and a trailing amount. */
export function RowsSkeleton({
  count,
}: Readonly<{
  /** Number of placeholder rows. */
  count: number
}>) {
  return (
    <div className="grid gap-2">
      {Array.from({ length: count }, (_, index) => `row-${index}`).map((id) => (
        <div
          className="flex items-center gap-3 rounded-lg border px-3 py-3"
          key={id}
        >
          <Skeleton className="size-8 shrink-0 rounded-md" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-36 max-w-full" />
            <Skeleton className="h-3.5 w-52 max-w-full" />
          </div>
          <Skeleton className="h-4 w-20 shrink-0" />
        </div>
      ))}
    </div>
  )
}
