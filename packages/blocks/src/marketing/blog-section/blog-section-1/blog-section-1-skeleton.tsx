import { Card } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { BlogSectionSkeleton } from '../shared/blog-section-load-state'

/** Loading placeholder of `BlogSection1`, shaped like its post cards. Rendered by the block while `pending`; it never fetches. */
export function BlogSection1Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <BlogSectionSkeleton label={label}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {['a', 'b', 'c'].map((id) => (
          <Card className="overflow-hidden" key={id}>
            <Skeleton className="aspect-16/10 rounded-none" />
            <div className="grid gap-3 p-5">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-4 w-full" />
              <div className="flex items-center gap-2.5 pt-3">
                <Skeleton className="size-8 rounded-full" />
                <Skeleton className="h-4 w-28" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </BlogSectionSkeleton>
  )
}
