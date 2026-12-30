import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import { legalSortLabels, legalTerms, legalTexts } from '../shared/legal-labels'
import { legalPublicationViews } from '../shared/legal-options'
import type { LegalPublication } from '../shared/types'

export const legal3Definition = defineCollection({
  key: 'legal-publications',
  record: {
    type: collectionType<LegalPublication>(),
    key: 'id',
    label: 'title',
  },
  layouts: { datatable: true },
  views: { items: legalPublicationViews, saved: true },
  columns: [
    { id: 'title', size: 320, loading: 'title' },
    { id: 'lawsuit', size: 260, hideable: true, icon: 'case' },
    { id: 'number', size: 260, hideable: true, icon: 'number' },
    { id: 'tribunal', size: 140, hideable: true, icon: 'court' },
    {
      id: 'availableOn',
      sort: 'availableOn',
      size: 150,
      hideable: true,
      icon: 'date',
    },
    { id: 'excerpt', size: 320, hideable: true, icon: 'excerpt' },
    {
      id: 'lawyers',
      size: 200,
      loading: 'avatar',
      hideable: true,
      icon: 'person',
    },
    { id: 'wait', size: 130, hideable: true, icon: 'daysLeft' },
  ],
  sorts: ['recent', 'availableOn'],
  create: {},
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    view: 'all',
    sort: { id: 'recent', direction: 'asc' },
    visibleColumns: ['title', 'lawsuit', 'number'],
  },
  labels: {
    columns: {
      availableOn: 'Made available',
      excerpt: 'Excerpt',
      lawsuit: legalTerms.lawsuit,
      lawyers: 'Lawyers',
      number: 'Number',
      title: 'Publication',
      tribunal: 'Court',
      wait: 'Waiting',
    },
    sorts: { ...legalSortLabels, availableOn: 'Made available' },
    views: {
      all: 'All',
      linked: 'With lawsuit',
      unlinked: legalTerms.noLawsuit,
    },
  },
  texts: {
    ...legalTexts,
    create: 'New publication',
    empty: 'No publications to decide on.',
    emptyFiltered: 'No publications match these filters.',
    errorTitle: 'Could not load the publications',
    loading: 'Loading publications',
    openRecord: 'Open publication {label}',
    pagination: 'Publications pagination',
    selectAll: 'Select all publications',
    selectionActions: 'Actions for the selected publications',
    title: 'Publications',
    toolbar: 'Publication controls',
    viewCount: {
      one: '{label}, {count} publication',
      other: '{label}, {count} publications',
    },
  },
})
