import { Skeleton } from '@tc96/primitives/skeleton'

/** Props of `Approval1Skeleton`. */
interface Approval1SkeletonProps {
  /** Accessible name of the skeleton. */
  label: string
}

/**
 * The loading placeholder of `Approval1`, one skeleton card per step. It carries no data.
 */
export function Approval1Skeleton({ label }: Readonly<Approval1SkeletonProps>) {
  return (
    <output
      aria-busy="true"
      aria-label={label}
      className="flex w-max items-start"
    >
      {[0, 1, 2].map((index) => (
        <div className="flex items-start" key={index}>
          <div className="grid w-64 gap-3 rounded-xl border p-4">
            <div className="flex items-center gap-2">
              <Skeleton className="size-8 rounded-full" />
              <Skeleton className="h-4 w-28" />
            </div>
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-3 w-32" />
          </div>
          {index < 2 ? <Skeleton className="mt-8 h-px w-6" /> : null}
        </div>
      ))}
    </output>
  )
}
