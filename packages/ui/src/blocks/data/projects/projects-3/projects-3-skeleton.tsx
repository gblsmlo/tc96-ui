import { DataCollectionRowsSkeleton } from '../../shared/collection/data-collection-load-state'

/**
 * Loading placeholder of `Projects3`: skeleton shapes laid out like its
 * content, announced to screen readers with `label`. `Projects3` renders it
 * while `pending` is set.
 */
export function Projects3Skeleton({
  label,
}: Readonly<{
  /**
   * Accessible name announced while the skeleton is shown; the block passes
   * `labels.loading`.
   */
  label: string
}>) {
  return (
    <DataCollectionRowsSkeleton
      cells={[
        ['title', 'title'],
        ['type', 'text'],
        ['priority', 'badge'],
        ['status', 'badge'],
        ['start', 'text'],
        ['due', 'text'],
        ['assignee', 'avatar'],
        ['tags', 'badge'],
      ]}
      grid="grid-cols-[3fr_1.5fr_1.5fr_1.5fr_1fr_1fr_1.5fr_1.5fr]"
      label={label}
    />
  )
}
