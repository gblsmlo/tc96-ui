import { documents2Texts } from '@tc96/locales/pt-BR/blocks/data/documents'
import { collectionType, defineCollection } from '@tc96/patterns'
import { type DocumentRecord, documentTypes } from './documents.ts'

export const documents2Collection = defineCollection({
  key: 'documents-2',
  record: {
    type: collectionType<DocumentRecord>(),
    key: 'id',
    label: 'name',
    pin: { field: 'pinned' },
  },
  layouts: {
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
    { id: 'name', loading: 'title' },
    { id: 'type' },
    { id: 'size' },
    { id: 'access' },
    { id: 'createdBy' },
    { id: 'createdAt' },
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
    open: { on: 'row', icon: 'open' },
    rename: {
      on: ['row', 'selection'],
      max: 1,
      icon: 'rename',
      when: { canEdit: true },
    },
    download: {
      on: ['row', 'selection'],
      icon: 'download',
      when: { file: true },
    },
    share: { on: 'row', icon: 'share' },
    delete: {
      on: ['row', 'selection'],
      icon: 'delete',
      tone: 'destructive',
      when: { canDelete: true },
    },
  },
  events: { upload: collectionType<readonly File[]>() },
  pagination: true,
  pageSizes: [12, 24, 48],
  savePreference: true,
  defaults: { pageSize: 12, sort: { id: 'newest', direction: 'desc' } },
  labels: documents2Texts.labels,
  texts: documents2Texts.texts,
})
