import type { CollectionViewInput } from '../types/definition'
import type { CollectionViewState } from '../types/state'

export function kanbanGroupBy(
  definition: CollectionViewInput,
  layout: CollectionViewState['layout'],
  groupBy: CollectionViewState['groupBy'],
): CollectionViewState['groupBy'] {
  const kanban = definition.layouts.kanban
  return layout === 'kanban' && groupBy === null && kanban !== undefined
    ? kanban.groupBy
    : groupBy
}
