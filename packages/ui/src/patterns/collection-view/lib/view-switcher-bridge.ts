import type { ViewSwitcherActionName } from '../../collection-toolbar/view-switcher/lib/view-switcher-schema'
import type { CollectionViewInput } from '../types/definition'
import type {
  CollectionViewAction,
  CollectionViewChange,
  CollectionViewChangeOf,
  CollectionViewState,
} from '../types/state'

export const collectionViewSwitcherIds = {
  all: 'all',
  fixedGroup: 'views',
  savedGroup: 'saved',
  savedPrefix: 'saved:',
} as const

function savedViewIdOf(viewId: string): string {
  const { savedPrefix } = collectionViewSwitcherIds
  return viewId.startsWith(savedPrefix)
    ? viewId.slice(savedPrefix.length)
    : viewId
}

export function collectionViewSwitcherValue(
  state: CollectionViewState,
): string | null {
  if (state.savedViewId !== null) {
    return `${collectionViewSwitcherIds.savedPrefix}${state.savedViewId}`
  }
  return state.view ?? collectionViewSwitcherIds.all
}

export function changeFromViewSwitcher<const D extends CollectionViewInput>(
  definition: D,
  viewId: string,
  group: string,
): CollectionViewChangeOf<D> {
  const input: CollectionViewInput = definition
  const ids = collectionViewSwitcherIds
  let change: CollectionViewChange
  if (group === ids.savedGroup) {
    change = { type: 'savedView', savedViewId: savedViewIdOf(viewId) }
  } else if (viewId === ids.all && input.views?.all) {
    change = { type: 'view', view: null }
  } else {
    change = { type: 'view', view: viewId }
  }
  return change as unknown as CollectionViewChangeOf<D>
}

export function actionFromViewSwitcher<const D extends CollectionViewInput>(
  viewId: string | null,
  action: ViewSwitcherActionName | 'create',
): Extract<CollectionViewAction<D>, { type: 'savedView' }> {
  const result = {
    type: 'savedView',
    operation: action,
    savedViewId:
      action === 'create' || viewId === null ? null : savedViewIdOf(viewId),
  }
  return result as unknown as Extract<
    CollectionViewAction<D>,
    { type: 'savedView' }
  >
}
