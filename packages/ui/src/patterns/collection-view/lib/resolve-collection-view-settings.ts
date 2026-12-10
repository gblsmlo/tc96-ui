import type {
  ViewSettingsDefinition,
  ViewSettingsSchema,
} from '../../view-settings/lib/view-settings-schema'
import type {
  CollectionViewInput,
  CollectionViewTextsOf,
} from '../types/definition'

export const collectionViewSettingsIds = {
  columns: 'columns',
  groupBy: 'groupBy',
  sort: 'sort',
  filterPrefix: 'filter:',
} as const

export function resolveCollectionViewSettings<
  const D extends CollectionViewInput,
>(
  definition: D,
  texts: CollectionViewTextsOf<D>,
): ViewSettingsSchema<ViewSettingsDefinition> | null {
  throw new Error('not implemented')
}
