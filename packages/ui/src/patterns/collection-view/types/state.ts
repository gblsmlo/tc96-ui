import type {
  CollectionViewActionIds,
  CollectionViewAddedActionIds,
  CollectionViewColumnIds,
  CollectionViewDensity,
  CollectionViewEditFields,
  CollectionViewEventsOf,
  CollectionViewFilterIds,
  CollectionViewFilterValue,
  CollectionViewGroupIds,
  CollectionViewLayoutIds,
  CollectionViewLayoutsInput,
  CollectionViewPageSizes,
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
  layout: keyof CollectionViewLayoutsInput
  pageSize: number | null
  sort: string
  view: string
}

export interface CollectionViewIdsOf<D> {
  action: CollectionViewActionIds<D>
  column: CollectionViewColumnIds<D>
  filter: CollectionViewFilterIds<D>
  group: CollectionViewGroupIds<D>
  layout: CollectionViewLayoutIds<D>
  pageSize: [CollectionViewPageSizes<D>] extends [never]
    ? null
    : CollectionViewPageSizes<D>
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
  groupBy: TIds['group'] | null
  collapsedGroupIds: readonly string[]
  visibleColumns: readonly TIds['column'][]
  selectedIds: readonly string[]
  page: number
  pageSize: TIds['pageSize']
  density: CollectionViewDensity
  expandedIds: readonly string[]
  showSubRecords: boolean
}

export type CollectionViewDefaultsOf<
  TIds extends CollectionViewIds = CollectionViewIds,
> = Partial<
  Omit<
    CollectionViewState<TIds>,
    'collapsedGroupIds' | 'expandedIds' | 'page' | 'selectedIds'
  >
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
  | { type: 'groupBy'; groupBy: TIds['group'] | null }
  | { type: 'collapseGroup'; groupId: string; collapsed: boolean }
  | { type: 'visibleColumns'; visibleColumns: readonly TIds['column'][] }
  | { type: 'select'; selectedIds: readonly string[]; cause?: 'action' }
  | { type: 'page'; page: number }
  | (TIds['pageSize'] extends null
      ? never
      : { type: 'pageSize'; pageSize: Exclude<TIds['pageSize'], null> })
  | { type: 'density'; density: CollectionViewDensity }
  | { type: 'expand'; id: string; expanded: boolean }
  | { type: 'showSubRecords'; showSubRecords: boolean }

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
      choice?: string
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
  | (D extends { readonly reorder: true }
      ? {
          type: 'reorder'
          id: string
          fromIndex: number
          toIndex: number
          overId: string
        }
      : never)

export type CollectionViewStateOf<D> = CollectionViewState<
  CollectionViewIdsOf<D>
>
export type CollectionViewChangeOf<D> = CollectionViewChange<
  CollectionViewIdsOf<D>
>
