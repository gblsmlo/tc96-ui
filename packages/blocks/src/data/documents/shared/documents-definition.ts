import {
  collectionType,
  defineCollection,
} from '@tc96/patterns/collection/core'
import {
  documentsSorts,
  documentsTypes,
  documentsViews,
} from './documents-options'
import type { DocumentsRow } from './types'

const typeLabels = {
  audio: 'Audio',
  document: 'Document',
  image: 'Image',
  link: 'Weblink',
  note: 'Note',
  video: 'Video',
} as const

const columnLabels = {
  access: 'Visibility',
  createdAt: 'Created',
  createdBy: 'Created by',
  name: 'Name',
  size: 'Size',
  type: 'Type',
} as const

export const documentsDefinition = defineCollection({
  key: 'documents',
  record: {
    type: collectionType<DocumentsRow>(),
    key: 'id',
    label: 'name',
    openWhen: { settled: true },
    stickyWhen: { pinned: true },
  },
  layouts: {
    datatable: true,
    gallery: {
      columns: 4,
      loading: {
        density: 'compact',
        eyebrow: false,
        footerSeparator: false,
        media: true,
      },
    },
  },
  views: { all: true, items: documentsViews, saved: true },
  columns: [
    { id: 'name', size: 420, loading: 'title' },
    { id: 'type', size: 150, grow: true, loading: 'badge' },
    { id: 'size', size: 110, grow: true, loading: 'text' },
    { id: 'access', size: 170, grow: true, loading: 'badge' },
    { id: 'createdBy', size: 190, grow: true, loading: 'avatar' },
    { id: 'createdAt', size: 140, grow: true, loading: 'text' },
  ],
  sorts: documentsSorts,
  filters: {
    type: { options: documentsTypes, multiple: true, icon: 'type' },
    creator: { options: 'people', icon: 'creator' },
  },
  groupings: {
    pinned: { field: 'pinned', options: 'pinnedGroups' },
    type: { field: 'type', options: documentsTypes },
  },
  actions: {
    open: { on: 'row', icon: 'open', when: { settled: true } },
    rename: {
      on: ['row', 'selection'],
      max: 1,
      icon: 'rename',
      when: { settled: true, canEdit: true },
    },
    download: {
      on: ['row', 'selection'],
      icon: 'download',
      when: { file: true, settled: true },
    },
    pin: {
      on: ['row', 'selection'],
      icon: 'pin',
      when: { settled: true, pinned: false },
    },
    unpin: { on: 'row', icon: 'unpin', when: { settled: true, pinned: true } },
    share: { on: 'row', icon: 'share', when: { settled: true } },
    delete: {
      on: ['row', 'selection'],
      icon: 'delete',
      tone: 'destructive',
      when: { uploading: false, canDelete: true },
    },
  },
  events: { upload: collectionType<readonly File[]>() },
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: {
    pageSize: 20,
    sort: { id: 'newest', direction: 'desc' },
  },
  labels: {
    columns: columnLabels,
    sorts: {
      newest: 'Newest',
      name: 'Name',
      oldest: 'Oldest',
    },
    filters: { type: 'Type', creator: 'Created by' },
    options: { type: typeLabels },
    anyValue: { creator: 'All' },
    groupings: { pinned: 'Pinned', type: 'Type' },
    actions: {
      open: 'Open',
      rename: 'Rename',
      download: 'Download',
      pin: 'Pin',
      unpin: 'Unpin',
      share: 'Visibility',
      delete: 'Delete',
    },
    views: {
      all: 'All',
      notes: 'Notes',
      documents: 'Documents',
      links: 'Weblinks',
      media: 'Media',
    },
  },
  texts: {
    access: {
      private: 'Private',
      public: 'Public',
      shared: 'Shared',
    },
    createOptions: {
      link: 'Weblink',
      note: 'Note',
      page: 'Document',
    },
    empty: 'No notes, documents or media here.',
    emptyFiltered: 'No items match these filters.',
    errorTitle: 'Could not list the documents',
    loading: 'Loading documents',
    noCreator: 'No author',
    noDate: '—',
    noSize: '—',
    openRecord: 'Open {label}',
    pagination: 'Documents pagination',
    pinned: 'Pinned',
    pinnedGroups: {
      pinned: 'Pinned',
      recent: 'Recent',
    },
    savedViews: {
      create: 'Save current view…',
      savedViews: 'My views',
    },
    selectAll: 'Select all documents',
    selectionActions: 'Actions for the selected documents',
    title: 'Documents',
    toolbar: 'Document controls',
    unpinRecord: 'Unpin {label}',
    upload: 'Upload file',
    uploadFailed: 'The file was not uploaded',
    uploadProgress: 'Upload of {label}',
    uploading: 'Uploading… {progress}%',
    viewCount: {
      one: '{label}, {count} item',
      other: '{label}, {count} items',
    },
    viewList: 'Views',
  },
})
