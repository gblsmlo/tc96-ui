import type { ViewSwitcherDefinition } from '../../view-switcher/lib/view-switcher-schema'
import type {
  CollectionViewInput,
  CollectionViewTextsOf,
} from '../types/definition'

export interface CollectionViewToolbarDescription {
  readonly title: string
  readonly switcher: ViewSwitcherDefinition | null
  readonly settings: boolean
  readonly savePreference: boolean
}

export function resolveCollectionViewToolbar<
  const D extends CollectionViewInput,
>(
  definition: D,
  texts: CollectionViewTextsOf<D>,
): CollectionViewToolbarDescription {
  throw new Error('not implemented')
}
