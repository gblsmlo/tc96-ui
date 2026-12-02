import { DataCollectionRowsSkeleton } from '../../shared/collection/data-collection-load-state'

/**
 * Loading placeholder of `Tasks4`: skeleton shapes laid out like its content,
 * announced to screen readers with `label`. `Tasks4` renders it while `pending`
 * is set.
 */
export function Tasks4Skeleton({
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
        ['due', 'text'],
        ['kind', 'text'],
        ['assignees', 'avatar'],
        ['updated', 'text'],
      ]}
      grid="grid-cols-[3fr_1fr_1.5fr_1.5fr_1fr]"
      label={label}
    />
  )
}
