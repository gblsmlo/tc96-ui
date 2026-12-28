import { Skeleton } from '@tc96/primitives/skeleton'

/** Placeholder shapes of `CampaignWidget1`, shown by its frame while `pending`. */
export function CampaignWidget1Skeleton() {
  return (
    <div className="grid gap-3">
      <Skeleton className="h-18 w-full" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-full" />
    </div>
  )
}
