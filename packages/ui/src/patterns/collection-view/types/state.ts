import type {
  CollectionDensity,
  CollectionLayout,
} from '../../collection/types/layout'
import type {
  CollectionViewActionIds,
  CollectionViewAddedActionIds,
  CollectionViewColumnIds,
  CollectionViewEditFields,
  CollectionViewEventsOf,
  CollectionViewFilterIds,
  CollectionViewFilterValue,
  CollectionViewGroupIds,
  CollectionViewLayoutIds,
  CollectionViewRecordOf,
  CollectionViewSortDirection,
  CollectionViewSortIds,
  CollectionViewViewIds,
} from './definition'

export interface CollectionViewIds {
  action: string
  column: string
  filter: string
  group: string
  layout: CollectionLayout
  sort: string
  view: string
}

export interface CollectionViewIdsOf<D> {
  action: CollectionViewActionIds<D>
  column: CollectionViewColumnIds<D>
  filter: CollectionViewFilterIds<D>
  group: CollectionViewGroupIds<D>
  layout: CollectionViewLayoutIds<D>
  sort: CollectionViewSortIds<D>
  view: CollectionViewViewIds<D>
}

export interface CollectionViewState<
  TIds extends CollectionViewIds = CollectionViewIds,
> {
  layout: TIds['layout']
  view: TIds['view'] | null
  savedViewId: string | null
  sort: { id: TIds['sort']; direction: CollectionViewSortDirection } | null
  filters: { readonly [K in TIds['filter']]?: CollectionViewFilterValue }
  search: string
  groupBy: TIds['group'] | null
  collapsedGroupIds: readonly string[]
  visibleColumns: readonly TIds['column'][]
  selectedIds: readonly string[]
  page: number
  density: CollectionDensity
}

export type CollectionViewDefaultsOf<
  TIds extends CollectionViewIds = CollectionViewIds,
> = Partial<
  Omit<CollectionViewState<TIds>, 'collapsedGroupIds' | 'page' | 'selectedIds'>
>

export type CollectionViewChange<
  TIds extends CollectionViewIds = CollectionViewIds,
> =
  | { type: 'layout'; layout: TIds['layout'] }
  | { type: 'view'; view: TIds['view'] | null }
  | { type: 'savedView'; savedViewId: string | null }
  | { type: 'sort'; sort: CollectionViewState<TIds>['sort'] }
  | {
      type: 'filter'
      filter: TIds['filter']
      value: CollectionViewFilterValue | null
    }
  | { type: 'clearFilters' }
  | { type: 'resetSettings' }
  | { type: 'search'; search: string }
  | { type: 'groupBy'; groupBy: TIds['group'] | null }
  | { type: 'collapseGroup'; groupId: string; collapsed: boolean }
  | { type: 'visibleColumns'; visibleColumns: readonly TIds['column'][] }
  | { type: 'select'; selectedIds: readonly string[]; cause?: 'action' }
  | { type: 'page'; page: number }
  | { type: 'density'; density: CollectionDensity }

export type CollectionViewRecordAction<D> =
  | { type: 'open'; id: string }
  | {
      [K in CollectionViewEditFields<D>]: {
        type: 'edit'
        id: string
        field: K
        value: CollectionViewRecordOf<D>[K]
      }
    }[CollectionViewEditFields<D>]
  | {
      [K in keyof CollectionViewEventsOf<D> & string]: {
        type: 'event'
        event: K
        payload: CollectionViewEventsOf<D>[K]
      }
    }[keyof CollectionViewEventsOf<D> & string]

export type CollectionViewAction<D> =
  | CollectionViewRecordAction<D>
  | {
      type: 'run'
      action: Exclude<
        CollectionViewActionIds<D>,
        CollectionViewAddedActionIds<D>
      >
      ids: readonly string[]
      choice?: string | readonly string[]
    }
  | { type: 'create'; option?: string }
  | {
      type: 'move'
      id: string
      groupBy: CollectionViewGroupIds<D>
      to: string | null
    }
  | {
      type: 'savedView'
      operation: 'create' | 'delete' | 'duplicate' | 'rename' | 'update'
      savedViewId: string | null
    }
  | { type: 'savePreference'; state: CollectionViewStateOf<D> }
  | { type: 'retry' }

export type CollectionViewStateOf<D> = CollectionViewState<
  CollectionViewIdsOf<D>
>
export type CollectionViewChangeOf<D> = CollectionViewChange<
  CollectionViewIdsOf<D>
>
