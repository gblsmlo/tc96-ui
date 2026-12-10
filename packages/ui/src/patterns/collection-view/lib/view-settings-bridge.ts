import type { JsonValue } from '../../view-settings/lib/view-settings-schema'
import type { CollectionViewInput } from '../types/definition'
import type {
  CollectionViewChangeOf,
  CollectionViewStateOf,
} from '../types/state'

export function collectionViewSettingsValue<
  const D extends CollectionViewInput,
>(
  definition: D,
  state: CollectionViewStateOf<D>,
): Readonly<Record<string, JsonValue>> {
  throw new Error('not implemented')
}

export interface CollectionViewSettingsDetails {
  readonly reason: 'clear' | 'item' | 'mode' | 'reset' | 'showAll'
  readonly id?: string
}

export function changeFromViewSettings<const D extends CollectionViewInput>(
  definition: D,
  state: CollectionViewStateOf<D>,
  next: Readonly<Record<string, unknown>>,
  details: CollectionViewSettingsDetails,
): CollectionViewChangeOf<D> | null {
  throw new Error('not implemented')
}
