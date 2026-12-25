import { Skeleton } from '@tc96/primitives/skeleton'
import { cn } from '@tc96/utils'
import { Changelog1Item } from './changelog-1-item'

function SkeletonRelease({ last }: Readonly<{ last?: boolean }>) {
  return (
    <Changelog1Item
      last={last}
      marker={<Skeleton className="mt-1.5 size-2.5 rounded-full" />}
    >
      <div className="grid gap-3 pt-1 sm:grid-cols-[7rem_1fr]">
        <Skeleton className="h-4 w-20" />
        <div className="grid gap-2">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    </Changelog1Item>
  )
}

/** Props of `Changelog1Skeleton`. */
interface Changelog1SkeletonProps {
  /** Merged into the root classes. */
  className?: string
  /** Accessible name of the skeleton. */
  label: string
  /** Heading shown above the placeholder rows. */
  title: string
}

/**
 * The loading placeholder of `Changelog1`, built from skeleton rows. It carries no data.
 */
export function Changelog1Skeleton({
  className,
  label,
  title,
}: Readonly<Changelog1SkeletonProps>) {
  return (
    <section
      aria-busy="true"
      aria-label={label}
      className={cn('grid gap-4', className)}
    >
      <h3 className="font-medium text-base">{title}</h3>
      <ol aria-label={title} className="m-0 list-none p-0">
        <SkeletonRelease />
        <SkeletonRelease last />
      </ol>
    </section>
  )
}
