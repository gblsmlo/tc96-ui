import {
  enVocabularyLabels,
  ptBRVocabularyLabels,
  type VocabularyLabels,
} from '@tc96/ui/lib/vocabulary'
import type {
  CollectionViewInput,
  CollectionViewPluralText,
  CollectionViewTexts,
  CollectionViewTextsOf,
} from '../types/definition'

export type CollectionViewVocabulary = Pick<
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

const defaultLocale = 'pt-BR'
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

export function collectionViewDefaultTexts(
  labels: CollectionViewVocabulary,
): CollectionViewTexts {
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
    anyValue: viewSettings.anyValue,
    clearFilters: viewSettings.clearFilters,
    clearSelection: collection.clearSelection,
    collapseGroup: collection.collapseGroup,
    collapseRecord: collection.collapseRecord,
    create: collection.create,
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
    showSubRecords: viewSettings.showSubRecords,
    sortBy: viewSettings.sortBy,
    sortDescending: viewSettings.sortDescending,
    toolbar: collection.toolbar,
    viewCount: { ...collectionCount.viewCount },
    viewList: viewSwitcher.trigger,
    visibleColumns: viewSettings.columns,
  }
}

export function resolveCollectionViewTexts<const D extends CollectionViewInput>(
  definition: D,
  locale?: string,
): CollectionViewTextsOf<D> {
  const vocabulary = locale?.toLowerCase().startsWith('en')
    ? enVocabularyLabels
    : ptBRVocabularyLabels
  const defaults = collectionViewDefaultTexts(vocabulary)
  const override = (definition as CollectionViewInput).texts
  const merged =
    override === undefined
      ? defaults
      : mergeTexts(defaults as unknown as TextTree, override)
  return merged as unknown as CollectionViewTextsOf<D>
}

export function formatCollectionViewText(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(placeholderPattern, (placeholder, name: string) =>
    Object.hasOwn(values, name) ? String(values[name]) : placeholder,
  )
}

export function pluralCollectionViewText(
  text: CollectionViewPluralText,
  count: number,
  locale?: string,
): string {
  const rules = new Intl.PluralRules(locale ?? defaultLocale)
  return rules.select(count) === 'one' ? text.one : text.other
}
