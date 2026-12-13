import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'

/** Loading placeholder of `Flow4`, with `aria-busy`. */
export function Flow4Skeleton({
  className,
  label,
  title,
}: Readonly<{
  /** Extra classes merged into the root element. */
  className?: string
  /** Accessible name of the busy region. */
  label: string
  /** Heading kept visible while loading. */
  title: string
}>) {
  return (
    <section
      aria-busy="true"
      aria-label={label}
      className={cn('grid gap-4', className)}
    >
      <h3 className="font-medium text-base">{title}</h3>
      <div className="grid justify-items-center gap-10 rounded-xl border p-6">
        <Skeleton className="h-24 w-56 rounded-xl" />
        <div className="flex gap-6">
          <Skeleton className="h-24 w-56 rounded-xl" />
          <Skeleton className="h-24 w-56 rounded-xl" />
        </div>
        <div className="flex gap-6">
          <Skeleton className="h-24 w-56 rounded-xl" />
          <Skeleton className="h-24 w-56 rounded-xl" />
          <Skeleton className="h-24 w-56 rounded-xl" />
        </div>
      </div>
    </section>
  )
}
