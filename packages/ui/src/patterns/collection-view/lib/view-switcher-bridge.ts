import type { ViewSwitcherActionName } from '../../view-switcher/lib/view-switcher-schema'
import type { CollectionViewInput } from '../types/definition'
import type {
  CollectionViewAction,
  CollectionViewChangeOf,
  CollectionViewState,
} from '../types/state'

export const collectionViewSwitcherIds = {
  all: 'all',
  fixedGroup: 'views',
  savedGroup: 'saved',
  savedPrefix: 'saved:',
} as const

export function collectionViewSwitcherValue(
  state: CollectionViewState,
): string | null {
  throw new Error('not implemented')
}

export function changeFromViewSwitcher<const D extends CollectionViewInput>(
  definition: D,
  viewId: string,
  group: string,
): CollectionViewChangeOf<D> {
  throw new Error('not implemented')
}

export function actionFromViewSwitcher<const D extends CollectionViewInput>(
  viewId: string | null,
  action: ViewSwitcherActionName | 'create',
): Extract<CollectionViewAction<D>, { type: 'savedView' }> {
  throw new Error('not implemented')
}
