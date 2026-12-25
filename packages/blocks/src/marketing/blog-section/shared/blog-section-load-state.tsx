import { Button } from '@tc96/primitives/button'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import type { ReactNode } from 'react'
import type { BlogSectionLoadLabels, BlogSectionLoadProps } from './types'

/** Busy wrapper (`output` with `aria-busy`) that every blog section skeleton renders its placeholder shapes inside. */
export function BlogSectionSkeleton({
  children,
  label,
}: Readonly<{
  /** Placeholder shapes of the cards. */
  children: ReactNode
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <output
      aria-busy="true"
      aria-label={label}
      className="block"
      data-slot="blog-section-skeleton"
    >
      {children}
    </output>
  )
}

/** What a blog section shows in place of its cards: the skeleton while `pending`, then the error surface, then the empty surface; `null` when the cards should render. */
export function blogSectionLoadState({
  empty,
  error,
  labels,
  onRetry,
  pending,
  skeleton,
}: Readonly<
  BlogSectionLoadProps & {
    empty: boolean
    labels: BlogSectionLoadLabels
    skeleton: ReactNode
  }
>): ReactNode {
  if (pending) return skeleton
  if (error)
    return (
      <StateSurface
        actions={
          onRetry ? (
            <Button onClick={onRetry} size="sm" variant="outline">
              {labels.retry}
            </Button>
          ) : undefined
        }
        description={labels.errorDescription}
        kind="error"
        title={labels.errorTitle}
      />
    )
  if (empty)
    return (
      <StateSurface
        description={labels.emptyDescription}
        kind="empty"
        title={labels.emptyTitle}
      />
    )
  return null
}
