import {
  enVocabularyLabels,
  ptBRVocabularyLabels,
  type VocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import type {
  CollectionDefinition,
  CollectionPluralText,
  CollectionTexts,
  CollectionTextsOf,
} from '../types/definition'

export type CollectionVocabulary = Pick<
  VocabularyLabels,
  | 'collection'
  | 'collectionCount'
  | 'viewDensity'
  | 'viewLayout'
  | 'viewSettings'
  | 'viewStatus'
  | 'viewSwitcher'
>

type TextTree = { readonly [key: string]: unknown }

const defaultLocale = 'en-US'
const placeholderPattern = /\{(\w+)\}/g

function isTextTree(value: unknown): value is TextTree {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function mergeTexts(base: TextTree, override: TextTree): TextTree {
  const merged: { [key: string]: unknown } = { ...base }
  for (const [key, value] of Object.entries(override)) {
    const current = merged[key]
    merged[key] =
      isTextTree(current) && isTextTree(value)
        ? mergeTexts(current, value)
        : value
  }
  return merged
}

export function collectionDefaultTexts(
  labels: CollectionVocabulary,
): CollectionTexts {
  const {
    collection,
    collectionCount,
    viewDensity,
    viewLayout,
    viewSettings,
    viewStatus,
    viewSwitcher,
  } = labels
  return {
    actions: collection.actions,
    addSubRecord: collection.addSubRecord,
    allDay: collection.allDay,
    anyValue: viewSettings.anyValue,
    cancel: collection.cancel,
    checklistProgress: { ...collectionCount.checklistProgress },
    clearFilters: viewSettings.clearFilters,
    clearSelection: collection.clearSelection,
    close: collection.close,
    collapseGroup: collection.collapseGroup,
    collapseRecord: collection.collapseRecord,
    create: collection.create,
    createSubRecord: collection.createSubRecord,
    createSubRecordOne: collection.createSubRecordOne,
    densities: {
      comfortable: viewDensity.comfortable,
      compact: viewDensity.compact,
      medium: viewDensity.medium,
    },
    density: viewSettings.density,
    display: viewSettings.display,
    empty: viewStatus.empty,
    emptyColumn: viewStatus.emptyColumn,
    emptyFiltered: viewStatus.emptyFiltered,
    emptyGroup: viewStatus.emptyGroup,
    errorDescription: viewStatus.errorDescription,
    errorTitle: viewStatus.errorTitle,
    expandGroup: collection.expandGroup,
    expandRecord: collection.expandRecord,
    filterCount: viewSettings.filterCount,
    filters: viewSettings.filters,
    firstPage: collection.firstPage,
    groupBy: viewSettings.groupBy,
    kanbanColumn: collection.kanbanColumn,
    lastPage: collection.lastPage,
    layouts: {
      calendar: viewLayout.calendar,
      datagrid: viewLayout.datagrid,
      datatable: viewLayout.datatable,
      gallery: viewLayout.gallery,
      kanban: viewLayout.kanban,
      list: viewLayout.list,
    },
    loading: viewStatus.loadingRow,
    marks: {
      favorite: collection.favorite,
      favorited: collection.favorited,
      favorites: collection.favorites,
      pin: collection.pin,
      pinned: collection.pinned,
      unfavorite: collection.unfavorite,
      unpin: collection.unpin,
    },
    moreActions: collection.moreActions,
    moveRecord: collection.moveRecord,
    newSubRecord: collection.newSubRecord,
    nextPage: collection.nextPage,
    noGroupValue: collection.noGroupValue,
    noGrouping: viewSettings.noGrouping,
    openRecord: collection.openRecord,
    organizeBy: viewSettings.organizeBy,
    pageRange: collection.pageRange,
    pageSize: collection.pageSize,
    pagination: collection.pagination,
    previousPage: collection.previousPage,
    recordActions: collection.recordActions,
    reorder: {
      cancel: collection.reorderCancel,
      column: collection.reorderColumn,
      drop: collection.reorderDrop,
      handle: collection.reorderHandle,
      instructions: collection.reorderInstructions,
      over: collection.reorderOver,
      start: collection.reorderStart,
    },
    reset: viewSettings.reset,
    retry: viewStatus.retry,
    savePreference: viewSettings.savePreference,
    savedViews: {
      create: viewSwitcher.create,
      delete: viewSwitcher.delete,
      duplicate: viewSwitcher.duplicate,
      empty: viewSwitcher.empty,
      modified: viewSwitcher.modified,
      options: viewSwitcher.options,
      rename: viewSwitcher.rename,
      savedViews: viewSwitcher.savedViews,
      search: viewSwitcher.search,
      searchPlaceholder: viewSwitcher.searchPlaceholder,
      update: viewSwitcher.update,
    },
    selectAll: collection.selectAll,
    selectRecord: collection.selectRecord,
    selectedCount: { ...collectionCount.selectedCount },
    selectionActions: collection.selectionActions,
    showAllColumns: viewSettings.showAllColumns,
    showAllRecords: collection.showAllRecords,
    showMoreRecords: { ...collectionCount.showMoreRecords },
    showSubRecords: viewSettings.showSubRecords,
    sortBy: viewSettings.sortBy,
    sortDescending: viewSettings.sortDescending,
    subRecordDescription: collection.subRecordDescription,
    subRecordDraft: collection.subRecordDraft,
    subRecordDraftCompleted: collection.subRecordDraftCompleted,
    subRecordTitle: collection.subRecordTitle,
    subRecordsOf: collection.subRecordsOf,
    toolbar: collection.toolbar,
    viewCount: { ...collectionCount.viewCount },
    viewSubRecords: collection.viewSubRecords,
    viewList: viewSwitcher.trigger,
    visibleColumns: viewSettings.columns,
  }
}

export function resolveCollectionTexts<const D extends CollectionDefinition>(
  definition: D,
  locale?: string,
): CollectionTextsOf<D> {
  const vocabulary = locale?.toLowerCase().startsWith('pt')
    ? ptBRVocabularyLabels
    : enVocabularyLabels
  const defaults = collectionDefaultTexts(vocabulary)
  const override = (definition as CollectionDefinition).texts
  const merged =
    override === undefined
      ? defaults
      : mergeTexts(defaults as unknown as TextTree, override)
  return merged as unknown as CollectionTextsOf<D>
}

export function formatCollectionText(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(placeholderPattern, (placeholder, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : placeholder,
  )
}

export function pluralCollectionText(
  text: CollectionPluralText,
  count: number,
  locale?: string,
): string {
  const rules = new Intl.PluralRules(locale ?? defaultLocale)
  return rules.select(count) === 'one' ? text.one : text.other
}
