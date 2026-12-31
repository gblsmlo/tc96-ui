import { documents1Texts } from '@tc96/locales/pt-BR/blocks/data/documents'
import { collectionType, defineCollection } from '@tc96/patterns'
import { type DocumentRecord, documentTypes } from './documents.ts'

export const documents1Collection = defineCollection({
  key: 'documents-1',
  record: {
    type: collectionType<DocumentRecord>(),
    key: 'id',
    label: 'name',
    pin: { field: 'pinned' },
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
  views: {
    all: true,
    items: ['notes', 'documents', 'links', 'media'],
    saved: true,
  },
  columns: [
    { id: 'name', sort: 'name', size: 420, loading: 'title' },
    { id: 'size', size: 110, grow: true, loading: 'text' },
    { id: 'access', size: 170, grow: true, loading: 'badge' },
    { id: 'createdBy', size: 190, grow: true, loading: 'avatar' },
    { id: 'createdAt', size: 140, grow: true, loading: 'text' },
  ],
  sorts: ['newest', 'name', 'oldest'],
  filters: {
    type: { options: documentTypes, multiple: true, icon: 'type' },
    creator: { options: 'people', icon: 'creator' },
  },
  groupings: {
    pinned: { field: 'pinned', options: 'pinnedGroups' },
    type: { field: 'type', options: documentTypes },
  },
  actions: {
    open: { on: 'selection', icon: 'open', max: 1 },
    rename: {
      on: 'selection',
      max: 1,
      icon: 'rename',
      when: { canEdit: true },
    },
    download: {
      on: 'selection',
      icon: 'download',
      when: { file: true },
      menu: 'more',
    },
    share: { on: 'selection', icon: 'share', menu: 'more' },
    delete: {
      on: 'selection',
      icon: 'delete',
      tone: 'destructive',
      when: { canDelete: true },
    },
  },
  events: { upload: collectionType<readonly File[]>() },
  pagination: true,
  pageSizes: [10, 20, 50],
  selection: true,
  savePreference: true,
  defaults: { pageSize: 20, sort: { id: 'newest', direction: 'desc' } },
  labels: documents1Texts.labels,
  texts: documents1Texts.texts,
})
