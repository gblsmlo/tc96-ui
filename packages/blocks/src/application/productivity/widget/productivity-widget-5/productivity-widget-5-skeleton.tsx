import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `ProductivityWidget5`, shown by its frame while `pending`. */
export function ProductivityWidget5Skeleton() {
  return (
    <div className="grid grid-cols-2 gap-5">
      {['a', 'b'].map((id) => (
        <div className="grid gap-1.5" key={id}>
          <Skeleton className="h-9 w-24" />
          <Skeleton className="h-4 w-16" />
        </div>
      ))}
    </div>
  )
}
