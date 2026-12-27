import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `CrmWidget8`, shown by its frame while `pending`. */
export function CrmWidget8Skeleton() {
  return (
    <div className="grid gap-3">
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-4 w-56 max-w-full" />
      <Skeleton className="h-16 w-full" />
      {['a', 'b', 'c'].map((id) => (
        <Skeleton className="h-9 w-full" key={id} />
      ))}
      <Skeleton className="h-9 w-full" />
    </div>
  )
}
