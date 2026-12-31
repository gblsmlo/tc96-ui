import { describe, expect, test } from 'bun:test'

import {
  enVocabularyLabels,
  type VocabularyLabels,
} from '@tc96/primitives/lib/vocabulary'
import type { CollectionDefinition, CollectionType } from '../types/definition'
import {
  collectionDefaultTexts,
  formatCollectionText,
  pluralCollectionText,
  resolveCollectionTexts,
} from './resolve-collection-texts'
import { testVocabulary } from '../../locale/test/vocabulary'

interface Request {
  readonly id: string
  readonly title: string
}

const bare = {
  key: 'requests',
  record: {
    type: {} as CollectionType<Request>,
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  columns: [{ id: 'title' }],
  labels: { columns: { title: 'Title' } },
} as const satisfies CollectionDefinition

const overridden = {
  ...bare,
  texts: {
    title: 'Requests',
    empty: 'Nothing to see',
    savedViews: { create: 'Save a new one' },
    selectedCount: { one: '{count} picked' },
    layouts: { datatable: 'Grid' },
  },
} as const satisfies CollectionDefinition

function deepFreeze<T>(value: T): T {
  if (typeof value === 'object' && value !== null) {
    for (const child of Object.values(value)) deepFreeze(child)
    Object.freeze(value)
  }
  return value
}

function expectedTexts(labels: VocabularyLabels) {
  const { collection, collectionCount, viewLayout, viewSettings } = labels
  const { viewDensity, viewStatus, viewSwitcher } = labels
  return {
    loading: viewStatus.loadingRow,
    empty: viewStatus.empty,
    emptyColumn: viewStatus.emptyColumn,
    emptyFiltered: viewStatus.emptyFiltered,
    emptyGroup: viewStatus.emptyGroup,
    errorTitle: viewStatus.errorTitle,
    errorDescription: viewStatus.errorDescription,
    retry: viewStatus.retry,
    display: viewSettings.display,
    sortBy: viewSettings.sortBy,
    sortDescending: viewSettings.sortDescending,
    filters: viewSettings.filters,
    groupBy: viewSettings.groupBy,
    visibleColumns: viewSettings.columns,
    clearFilters: viewSettings.clearFilters,
    savePreference: viewSettings.savePreference,
    reset: viewSettings.reset,
    noGrouping: viewSettings.noGrouping,
    noGroupValue: collection.noGroupValue,
    anyValue: viewSettings.anyValue,
    showAllColumns: viewSettings.showAllColumns,
    showSubRecords: viewSettings.showSubRecords,
    filterCount: viewSettings.filterCount,
    viewList: viewSwitcher.trigger,
    savedViews: {
      create: viewSwitcher.create,
      rename: viewSwitcher.rename,
      duplicate: viewSwitcher.duplicate,
      delete: viewSwitcher.delete,
      update: viewSwitcher.update,
      modified: viewSwitcher.modified,
      options: viewSwitcher.options,
      savedViews: viewSwitcher.savedViews,
      search: viewSwitcher.search,
      searchPlaceholder: viewSwitcher.searchPlaceholder,
      empty: viewSwitcher.empty,
    },
    viewCount: collectionCount.viewCount,
    selectedCount: collectionCount.selectedCount,
    selectionActions: collection.selectionActions,
    clearSelection: collection.clearSelection,
    selectAll: collection.selectAll,
    selectRecord: collection.selectRecord,
    openRecord: collection.openRecord,
    organizeBy: viewSettings.organizeBy,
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
    actions: collection.actions,
    expandGroup: collection.expandGroup,
    collapseGroup: collection.collapseGroup,
    expandRecord: collection.expandRecord,
    collapseRecord: collection.collapseRecord,
    pagination: collection.pagination,
    pageRange: collection.pageRange,
    pageSize: collection.pageSize,
    firstPage: collection.firstPage,
    previousPage: collection.previousPage,
    nextPage: collection.nextPage,
    lastPage: collection.lastPage,
    toolbar: collection.toolbar,
    create: collection.create,
    addSubRecord: collection.addSubRecord,
    cancel: collection.cancel,
    close: collection.close,
    newSubRecord: collection.newSubRecord,
    subRecordDescription: collection.subRecordDescription,
    subRecordTitle: collection.subRecordTitle,
    createSubRecord: collection.createSubRecord,
    createSubRecordOne: collection.createSubRecordOne,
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
    subRecordsOf: collection.subRecordsOf,
    viewSubRecords: collection.viewSubRecords,
    allDay: collection.allDay,
    kanbanColumn: collection.kanbanColumn,
    moveRecord: collection.moveRecord,
    showAllRecords: collection.showAllRecords,
    subRecordDraft: collection.subRecordDraft,
    subRecordDraftCompleted: collection.subRecordDraftCompleted,
    checklistProgress: collectionCount.checklistProgress,
    showMoreRecords: collectionCount.showMoreRecords,
    density: viewSettings.density,
    densities: {
      comfortable: viewDensity.comfortable,
      compact: viewDensity.compact,
      medium: viewDensity.medium,
    },
    layouts: {
      calendar: viewLayout.calendar,
      datagrid: viewLayout.datagrid,
      datatable: viewLayout.datatable,
      gallery: viewLayout.gallery,
      kanban: viewLayout.kanban,
      list: viewLayout.list,
    },
  }
}

describe('resolveCollectionTexts: no texts in the definition', () => {
  test('gives the English vocabulary by default', () => {
    expect(resolveCollectionTexts(bare)).toEqual(
      expectedTexts(enVocabularyLabels),
    )
  })

  test('gives the vocabulary it receives', () => {
    expect(resolveCollectionTexts(bare, testVocabulary)).toEqual(
      expectedTexts(testVocabulary),
    )
  })

  test('gives the English vocabulary for en', () => {
    expect(resolveCollectionTexts(bare, enVocabularyLabels)).toEqual(
      expectedTexts(enVocabularyLabels),
    )
  })

  test('shows no heading because the title belongs to the domain', () => {
    expect(resolveCollectionTexts(bare, testVocabulary).title).toBeUndefined()
    expect(
      resolveCollectionTexts(bare, enVocabularyLabels).title,
    ).toBeUndefined()
  })

  test('names only the layouts the pattern draws', () => {
    const texts = resolveCollectionTexts(bare, enVocabularyLabels)
    expect(Object.keys(texts.layouts).sort()).toEqual([
      'calendar',
      'datagrid',
      'datatable',
      'gallery',
      'kanban',
      'list',
    ])
  })
})

describe('resolveCollectionTexts: a texts override', () => {
  test('replaces only the fields it names', () => {
    const base = expectedTexts(testVocabulary)
    expect(resolveCollectionTexts(overridden, testVocabulary)).toEqual({
      ...base,
      title: 'Requests',
      empty: 'Nothing to see',
      savedViews: { ...base.savedViews, create: 'Save a new one' },
      selectedCount: { ...base.selectedCount, one: '{count} picked' },
      layouts: { ...base.layouts, datatable: 'Grid' },
    })
  })

  test('wins over the vocabulary in English too', () => {
    const texts = resolveCollectionTexts(overridden, enVocabularyLabels)
    const base = expectedTexts(enVocabularyLabels)
    expect(texts.empty).toBe('Nothing to see')
    expect(texts.retry).toBe(base.retry)
    expect(texts.selectedCount.other).toBe(base.selectedCount.other)
  })

  test('does not write to the definition', () => {
    const frozen = deepFreeze({
      ...overridden,
      texts: { ...overridden.texts },
    })
    expect(() => resolveCollectionTexts(frozen, testVocabulary)).not.toThrow()
    expect(frozen.texts.empty).toBe('Nothing to see')
  })
})

describe('collectionDefaultTexts', () => {
  test('maps every text to its vocabulary key', () => {
    expect(collectionDefaultTexts(testVocabulary)).toEqual(
      expectedTexts(testVocabulary),
    )
    expect(collectionDefaultTexts(enVocabularyLabels)).toEqual(
      expectedTexts(enVocabularyLabels),
    )
  })
})

describe('formatCollectionText', () => {
  test('puts each named value in place of its {name}', () => {
    expect(
      formatCollectionText('{first}–{last} de {total}', {
        first: 1,
        last: 25,
        total: 140,
      }),
    ).toBe('1–25 de 140')
  })

  test('writes text and numbers alike', () => {
    expect(
      formatCollectionText('{label} ({count})', {
        label: 'Status',
        count: 2,
      }),
    ).toBe('Status (2)')
  })

  test('leaves a template without names as it is', () => {
    expect(formatCollectionText('Nenhum registro', { count: 1 })).toBe(
      'Nenhum registro',
    )
  })
})

describe('pluralCollectionText', () => {
  const text = { one: 'um caso', other: 'varios casos' }

  test('follows the plural rules of the locale for every count', () => {
    for (const locale of ['pt-BR', 'en']) {
      const rules = new Intl.PluralRules(locale)
      for (const count of [0, 1, 2, 5, 21]) {
        const form = rules.select(count) === 'one' ? 'one' : 'other'
        expect(pluralCollectionText(text, count, locale)).toBe(text[form])
      }
    }
  })

  test('uses the singular form for one in English and the plural for zero', () => {
    expect(pluralCollectionText(text, 1, 'en')).toBe('um caso')
    expect(pluralCollectionText(text, 0, 'en')).toBe('varios casos')
  })

  test('writes the count in the chosen form', () => {
    const counted = { one: '{count} caso', other: '{count} casos' }
    expect(pluralCollectionText(counted, 1, 'en')).toMatch(/caso$/)
    expect(pluralCollectionText(counted, 3, 'en')).toMatch(/casos$/)
  })
})
