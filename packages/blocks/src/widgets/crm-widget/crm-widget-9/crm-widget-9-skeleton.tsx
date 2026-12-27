import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `CrmWidget9`, shown by its frame while `pending`. */
export function CrmWidget9Skeleton() {
  return (
    <div className="grid gap-4">
      <Skeleton className="h-9 w-40 max-w-full" />
      <Skeleton className="h-1.5 w-full" />
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
