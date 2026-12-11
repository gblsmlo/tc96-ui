import type { CollectionViewTexts } from '../types/definition'

type KeyTree<T> = {
  readonly [K in keyof Required<T>]: Required<T>[K] extends string
    ? true
    : KeyTree<Required<T>[K]>
}

export type CollectionViewTextKeys = KeyTree<CollectionViewTexts>

export const collectionViewTextKeys: CollectionViewTextKeys = {
  actions: true,
  anyValue: true,
  clearFilters: true,
  clearSelection: true,
  collapseGroup: true,
  create: true,
  display: true,
  empty: true,
  emptyColumn: true,
  emptyFiltered: true,
  emptyGroup: true,
  errorDescription: true,
  errorTitle: true,
  expandGroup: true,
  filterCount: true,
  filters: true,
  firstPage: true,
  groupBy: true,
  lastPage: true,
  layouts: {
    datatable: true,
    gallery: true,
    kanban: true,
    list: true,
  },
  loading: true,
  nextPage: true,
  noGroupValue: true,
  noGrouping: true,
  openRecord: true,
  organizeBy: true,
  pageRange: true,
  pagination: true,
  previousPage: true,
  recordActions: true,
  reset: true,
  retry: true,
  savePreference: true,
  savedViews: {
    create: true,
    delete: true,
    duplicate: true,
    empty: true,
    modified: true,
    options: true,
    rename: true,
    savedViews: true,
    search: true,
    searchPlaceholder: true,
    update: true,
  },
  selectAll: true,
  selectRecord: true,
  selectedCount: { one: true, other: true },
  selectionActions: true,
  showAllColumns: true,
  sortBy: true,
  title: true,
  toolbar: true,
  viewCount: { one: true, other: true },
  viewList: true,
  visibleColumns: true,
}
