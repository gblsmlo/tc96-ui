import type {
  CollectionGroupingId,
  CollectionRecords,
} from '../../layout-shared/types/collection-records'
import type { CollectionLayout } from './layout'

export type {
  CollectionGroup,
  CollectionGroupingDimension,
  CollectionGroupingId,
  CollectionOption,
  CollectionRecords,
} from '../../layout-shared/types/collection-records'
export type { CollectionDensity, CollectionLayout } from './layout'

/** @deprecated Renamed to `CollectionRecords`; the name `CollectionDefinition` passes to the collection definition (`.specs/collection/design.md`, section 4). */
export type CollectionDefinition<TRecord = unknown> = CollectionRecords<TRecord>

export interface CollectionPreferences {
  /** `null` é a coleção sem agrupamento, que a Lista e o DataGrid sabem renderizar. */
  groupBy: CollectionGroupingId | null
  layout: CollectionLayout
}

export interface CollectionRecordChange<TRecord = unknown> {
  grouping: CollectionGroupingId
  record: TRecord
  previousRecord: TRecord
  reason: 'grouping'
}

export type CollectionPreferencesChangeReason = 'grouping' | 'layout'

export interface CollectionPreferencesChangeDetails {
  reason: CollectionPreferencesChangeReason
}
