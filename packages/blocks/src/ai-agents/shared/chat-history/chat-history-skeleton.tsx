import { Skeleton } from '@tc96/primitives/skeleton'

const titleWidths = ['w-3/5', 'w-2/5', 'w-1/2', 'w-1/3']

/** Loading placeholder of the history, in the shape of its rows. */
export function ChatHistorySkeleton({
  label,
}: Readonly<{
  /** Accessible name of the element. */
  label: string
}>) {
  return (
    <output aria-busy="true" aria-label={label} className="flex flex-col gap-4">
      {titleWidths.map((width) => (
        <span className="flex items-center gap-2" key={width}>
          <Skeleton className="size-5 rounded-full" />
          <Skeleton className={`h-5 ${width}`} />
          <Skeleton className="ms-auto h-5 w-14" />
        </span>
      ))}
    </output>
  )
}
