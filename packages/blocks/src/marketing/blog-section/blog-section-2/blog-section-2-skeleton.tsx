import { Skeleton } from '@tc96/primitives/skeleton'
import { BlogSectionSkeleton } from '../shared/blog-section-load-state'

/** Loading placeholder of `BlogSection2`, shaped like its cover cards. Rendered by the block while `pending`; it never fetches. */
export function BlogSection2Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <BlogSectionSkeleton label={label}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {['a', 'b', 'c'].map((id) => (
          <Skeleton className="aspect-square rounded-2xl" key={id} />
        ))}
      </div>
    </BlogSectionSkeleton>
  )
}
