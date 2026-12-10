import {
  BrowserIcon,
  FileTextIcon,
  FilmSlateIcon,
  GlobeIcon,
  type Icon,
  ImageSquareIcon,
  LockSimpleIcon,
  NotepadIcon,
  SquaresFourIcon,
  UsersIcon,
  WaveformIcon,
} from '@phosphor-icons/react'
import {
  type PropertyTone,
  propertyToneClassName,
  propertyToneColor,
} from '@tc96/ui/lib/property-tone'
import type {
  DocumentsAccess,
  DocumentsGroupBy,
  DocumentsMode,
  DocumentsRecord,
  DocumentsSort,
  DocumentsType,
  DocumentsView,
} from './types'

export const documentsModes: readonly DocumentsMode[] = ['table', 'gallery']

export const documentsViews: readonly DocumentsView[] = [
  'all',
  'notes',
  'documents',
  'links',
  'media',
]

export const documentsTypes: readonly DocumentsType[] = [
  'note',
  'document',
  'link',
  'image',
  'video',
  'audio',
]

export const documentsViewTypes: Readonly<
  Record<DocumentsView, readonly DocumentsType[]>
> = {
  all: [],
  documents: ['document'],
  links: ['link'],
  media: ['image', 'video', 'audio'],
  notes: ['note'],
}

export const documentsAccesses: readonly DocumentsAccess[] = [
  'private',
  'shared',
  'public',
]

export const documentsSorts: readonly DocumentsSort[] = ['name', 'oldest']

export const documentsGroupings: readonly DocumentsGroupBy[] = [
  'pinned',
  'type',
]

export const documentsTypeIcons: Record<DocumentsType, Icon> = {
  audio: WaveformIcon,
  document: FileTextIcon,
  image: ImageSquareIcon,
  link: BrowserIcon,
  note: NotepadIcon,
  video: FilmSlateIcon,
}

export const documentsTypeTones: Record<DocumentsType, PropertyTone> = {
  audio: 'success',
  document: 'info',
  image: 'purple',
  link: 'teal',
  note: 'warning',
  video: 'danger',
}

export const documentsTypeClassName = (type: DocumentsType) =>
  propertyToneClassName[documentsTypeTones[type]]

export const documentsTypeColor = (type: DocumentsType) =>
  propertyToneColor[documentsTypeTones[type]]

export const documentsViewIcons: Record<DocumentsView, Icon> = {
  all: SquaresFourIcon,
  documents: FileTextIcon,
  links: BrowserIcon,
  media: ImageSquareIcon,
  notes: NotepadIcon,
}

export const documentsAccessIcons: Record<DocumentsAccess, Icon> = {
  private: LockSimpleIcon,
  public: GlobeIcon,
  shared: UsersIcon,
}

const mediaTypes = ['image', 'video', 'audio'] as const

export function documentsTypeOf(record: DocumentsRecord): DocumentsType {
  if (record.kind === 'link') return 'link'
  if (record.kind !== 'file')
    return record.kind === 'note' ? 'note' : 'document'
  const family = record.contentType.split('/')[0]
  return mediaTypes.find((type) => type === family) ?? 'document'
}
