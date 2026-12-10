import type { CollectionLayout } from '../../collection/types/layout'
import type {
  CollectionViewDefaultsInput,
  CollectionViewInput,
} from '../types/definition'
import type { CollectionViewState, CollectionViewStateOf } from '../types/state'

function defaultView(definition: CollectionViewInput): string | null {
  const views = definition.views
  if (views === undefined || views.all) return null
  return views.items[0] ?? null
}

export function initialCollectionViewState<const D extends CollectionViewInput>(
  definition: D,
): CollectionViewStateOf<D> {
  const defaults: CollectionViewDefaultsInput = definition.defaults ?? {}
  const layout =
    defaults.layout ?? (Object.keys(definition.layouts)[0] as CollectionLayout)
  const kanban = definition.layouts.kanban
  const groupBy =
    defaults.groupBy ??
    (layout === 'kanban' && kanban !== undefined ? kanban.groupBy : null)

  const state: CollectionViewState = {
    layout,
    view: defaults.view !== undefined ? defaults.view : defaultView(definition),
    savedViewId: null,
    sort: defaults.sort ? { ...defaults.sort } : null,
    filters: { ...defaults.filters },
    search: '',
    groupBy,
    collapsedGroupIds: [],
    visibleColumns: defaults.visibleColumns
      ? [...defaults.visibleColumns]
      : definition.columns
          .filter((column) => !column.hidden)
          .map((column) => column.id),
    selectedIds: [],
    page: 1,
    density: defaults.density ?? 'medium',
  }
  return state as unknown as CollectionViewStateOf<D>
}
