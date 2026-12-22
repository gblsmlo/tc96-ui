import type {
  DocumentsAccess,
  DocumentsCreateOption,
  DocumentsRecord,
  DocumentsRow,
  DocumentsSort,
  DocumentsType,
  DocumentsView,
} from './types'

export const documentsViews = [
  'notes',
  'documents',
  'links',
  'media',
] as const satisfies readonly DocumentsView[]

export const documentsTypes = [
  'note',
  'document',
  'link',
  'image',
  'video',
  'audio',
] as const satisfies readonly DocumentsType[]

export const documentsViewTypes = {
  documents: ['document'],
  links: ['link'],
  media: ['image', 'video', 'audio'],
  notes: ['note'],
} as const satisfies Record<DocumentsView, readonly DocumentsType[]>

export const documentsAccesses = [
  'private',
  'shared',
  'public',
] as const satisfies readonly DocumentsAccess[]

export const documentsSorts = [
  'newest',
  'name',
  'oldest',
] as const satisfies readonly DocumentsSort[]

export const documentsCreateOptions = [
  'page',
  'note',
  'link',
] as const satisfies readonly DocumentsCreateOption[]

const mediaTypes = ['image', 'video', 'audio'] as const

export function documentsTypeOf(record: DocumentsRecord): DocumentsType {
  if (record.kind === 'link') return 'link'
  if (record.kind !== 'file')
    return record.kind === 'note' ? 'note' : 'document'
  const family = record.contentType.split('/')[0]
  return mediaTypes.find((type) => type === family) ?? 'document'
}

export function documentsRowOf(record: DocumentsRecord): DocumentsRow {
  const upload = record.kind === 'file' ? (record.upload ?? null) : null
  return {
    ...record,
    file: record.kind === 'file',
    settled: upload === null,
    type: documentsTypeOf(record),
    uploading: upload?.status === 'uploading',
  }
}
