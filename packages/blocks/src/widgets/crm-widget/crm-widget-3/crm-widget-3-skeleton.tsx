import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `CrmWidget3`, shown by its frame while `pending`. */
export function CrmWidget3Skeleton() {
  return (
    <div className="grid gap-4">
      {['a', 'b', 'c', 'd'].map((id) => (
        <div className="flex items-center gap-3" key={id}>
          <div className="grid flex-1 gap-1.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </div>
          <div className="grid justify-items-end gap-1.5">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-4 w-20" />
          </div>
        </div>
      ))}
    </div>
  )
}
