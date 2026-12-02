import type {
  SelectPropertyLabels,
  TextPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'

export type RecordPreview5Person = PersonPropertyOption

export type RecordPreview5Kind = 'file' | 'link' | 'note'

export type RecordPreview5Type =
  | 'audio'
  | 'document'
  | 'image'
  | 'link'
  | 'note'
  | 'video'

export type RecordPreview5TypeColors = Partial<
  Record<RecordPreview5Type, string>
>

export interface RecordPreview5Record {
  canEdit?: boolean
  createdAt: string
  description?: string | null
  id: string
  kind: RecordPreview5Kind
  location?: string | null
  name: string
  ownerId: string | null
  pinned: boolean
  previewUrl?: string | null
  size?: string | null
  type: RecordPreview5Type
  updatedAt: string
  url?: string | null
}

export type RecordPreview5Changes = Partial<
  Pick<RecordPreview5Record, 'name' | 'pinned'>
>

export type RecordPreview5Field =
  | 'address'
  | 'createdAt'
  | 'id'
  | 'location'
  | 'name'
  | 'owner'
  | 'pinned'
  | 'size'
  | 'type'
  | 'updatedAt'

export type RecordPreview5Group = 'properties' | 'record'

export interface RecordPreview5Labels {
  close: string
  copyAddress: string
  copyId: string
  download: string
  expand: string
  fields: Record<RecordPreview5Field, string>
  groups: Record<RecordPreview5Group, string>
  more: string
  noAddress: string
  noLocation: string
  noName: string
  noOwner: string
  noSize: string
  openRecord: string
  pinned: Record<'no' | 'yes', string>
  select: Partial<SelectPropertyLabels>
  text: Partial<TextPropertyLabels>
  types: Record<RecordPreview5Type, string>
}

export type RecordPreview5LabelsOverride = Partial<
  Omit<RecordPreview5Labels, 'fields' | 'groups' | 'pinned' | 'types'>
> & {
  fields?: Partial<RecordPreview5Labels['fields']>
  groups?: Partial<RecordPreview5Labels['groups']>
  pinned?: Partial<RecordPreview5Labels['pinned']>
  types?: Partial<RecordPreview5Labels['types']>
}

export interface RecordPreview5Props {
  /** Class names merged into the sheet popup. */
  className?: string
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview5LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called by the download action, which renders only for a file when this is passed. */
  onDownload?: () => void
  /** Called by the Expand button of the header, which renders only when this is passed. */
  onExpand?: () => void
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called by the action that opens the record, which renders only when this is passed. */
  onOpenRecord?: () => void
  /** Called with the changed fields when the user edits a property in place; the app owns the record and persists the change. */
  onRecordChange: (changes: RecordPreview5Changes) => void
  /** Whether the sheet is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordPreview5Person[]
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview5Record
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
  /** Color of each document type, by type. */
  typeColors?: RecordPreview5TypeColors
}
