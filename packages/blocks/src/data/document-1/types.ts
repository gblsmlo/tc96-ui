export type DocumentsKind = 'file' | 'link' | 'note' | 'page'

export type DocumentsType =
  | 'audio'
  | 'document'
  | 'image'
  | 'link'
  | 'note'
  | 'video'

export type DocumentsView = 'documents' | 'links' | 'media' | 'notes'

export type DocumentsAccess = 'private' | 'public' | 'shared'

export type DocumentsSort = 'name' | 'newest' | 'oldest'

export type DocumentsCreateOption = 'link' | 'note' | 'page'

export type DocumentsUpload =
  | { progress: number; status: 'uploading' }
  | { error: string; status: 'failed' }

interface DocumentsRecordBase {
  access: DocumentsAccess
  canDelete?: boolean
  canEdit?: boolean
  createdAt: string
  createdById: string | null
  id: string
  linkedTo: string | null
  name: string
  pinned: boolean
}

export interface DocumentsFileRecord extends DocumentsRecordBase {
  contentType: string
  kind: 'file'
  previewUrl?: string | null
  size: string | null
  upload?: DocumentsUpload | null
}

export interface DocumentsLinkRecord extends DocumentsRecordBase {
  /** URL of the site icon, shown in place of the type icon on a row and a pinned card. */
  iconUrl?: string | null
  kind: 'link'
  /** URL of the preview image, shown on the gallery card in place of the type icon. */
  previewUrl?: string | null
  site?: string | null
  url: string
}

export interface DocumentsWrittenRecord extends DocumentsRecordBase {
  excerpt?: string | null
  kind: 'note' | 'page'
}

export type DocumentsRecord =
  | DocumentsFileRecord
  | DocumentsLinkRecord
  | DocumentsWrittenRecord

/** The fields `documentsRowOf` derives from a record, because a definition groups by a record field and its `when` reads boolean fields only. */
export interface DocumentsRowFields {
  readonly file: boolean
  readonly settled: boolean
  readonly type: DocumentsType
  readonly uploading: boolean
}

export type DocumentsRow = DocumentsRecord & DocumentsRowFields

export type DocumentsColumnId =
  | 'access'
  | 'createdAt'
  | 'createdBy'
  | 'name'
  | 'size'
  | 'type'

export type DocumentsActionId =
  | 'delete'
  | 'download'
  | 'open'
  | 'pin'
  | 'rename'
  | 'share'
  | 'unpin'

export interface DocumentsPartsOptions {
  /** How the Tipo column renders: `plain` shows the icon and the label in the type tone, `badge` shows a badge. */
  readonly typeVariant: 'badge' | 'plain'
  /** File types the upload picker accepts, as an `accept` attribute value. */
  readonly uploadAccept?: string
  /** The records of the pinned strip, drawn above the cards only while the layout is Galeria; `Document1` fills it from its `pinnedRecords` prop. */
  readonly pinnedRecords?: readonly DocumentsRecord[]
}
