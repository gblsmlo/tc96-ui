import type {
  PropertyOption,
  SelectPropertyLabels,
  TagsPropertyLabels,
  TextPropertyLabels,
} from '@tc96/ui/patterns/properties/core'
import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'
import type {
  RecordPreviewStatus,
  RecordPreviewStatusLabels,
} from '@tc96/ui/patterns/records/preview/core'

export type RecordPreview4Person = PersonPropertyOption

export type RecordPreview4Justice = 'federal' | 'labor' | 'state'

export type RecordPreview4Instance =
  | 'first-degree'
  | 'other'
  | 'second-degree'
  | 'superior'
  | 'supreme'

export type RecordPreview4Phase =
  | 'appeal'
  | 'archiving'
  | 'awaiting-judgment'
  | 'conciliation-hearing'
  | 'funds-release'
  | 'initial-order'
  | 'interlocutory-appeal'
  | 'judgment-enforcement'
  | 'sanitation-order'
  | 'small-claims-appeal'
  | 'summons'
  | 'trial-hearing'

export type RecordPreview4CatalogKey =
  | 'instance'
  | 'justice'
  | 'phase'
  | 'smallClaims'

export type RecordPreview4Catalog = Readonly<
  Record<RecordPreview4CatalogKey, readonly PropertyOption[]>
>

export interface RecordPreview4CatalogLabels {
  instance: Record<RecordPreview4Instance, string>
  justice: Record<RecordPreview4Justice, string>
  phase: Record<RecordPreview4Phase, string>
  smallClaims: Record<'no' | 'yes', string>
}

export interface RecordPreview4Record {
  actionClass: string | null
  caseNumber: string | null
  claimAmountCents: number | null
  contractId: string | null
  courtDivision: string | null
  courtSlug: string | null
  courtVenue: string | null
  createdAt: string
  defendants: readonly string[]
  description?: string | null
  id: string
  instance: string | null
  justice: string | null
  phaseId: string | null
  plaintiffs: readonly string[]
  responsibleId: string | null
  smallClaims: boolean
  subject: string | null
  tagIds: readonly string[]
  title: string
  updatedAt: string
}

export type RecordPreview4Changes = Partial<
  Pick<
    RecordPreview4Record,
    | 'actionClass'
    | 'caseNumber'
    | 'contractId'
    | 'courtDivision'
    | 'courtSlug'
    | 'courtVenue'
    | 'instance'
    | 'justice'
    | 'phaseId'
    | 'responsibleId'
    | 'smallClaims'
    | 'subject'
    | 'tagIds'
  >
>

export type RecordPreview4Field =
  | 'actionClass'
  | 'caseNumber'
  | 'claimAmount'
  | 'contract'
  | 'court'
  | 'createdAt'
  | 'defendant'
  | 'division'
  | 'id'
  | 'instance'
  | 'justice'
  | 'phase'
  | 'plaintiff'
  | 'responsible'
  | 'smallClaims'
  | 'subject'
  | 'tags'
  | 'updatedAt'
  | 'venue'

export type RecordPreview4Group = 'lawsuit' | 'properties' | 'record'

export interface RecordPreview4Labels {
  caseNumberPlaceholder: string
  close: string
  copyId: string
  copyNumber: string
  expand: string
  fallbackTitle: string
  fields: Record<RecordPreview4Field, string>
  groups: Record<RecordPreview4Group, string>
  noAction: string
  noAmount: string
  noContract: string
  noCourt: string
  noDivision: string
  noInstance: string
  noJustice: string
  noNumber: string
  noPhase: string
  noResponsible: string
  noSubject: string
  noVenue: string
  notInformed: string
  select: Partial<SelectPropertyLabels>
  status: RecordPreviewStatusLabels
  tagPicker: Partial<TagsPropertyLabels>
  tagsPlaceholder: string
  text: Partial<TextPropertyLabels>
}

export type RecordPreview4LabelsOverride = Partial<
  Omit<RecordPreview4Labels, 'fields' | 'groups' | 'status'>
> & {
  fields?: Partial<RecordPreview4Labels['fields']>
  groups?: Partial<RecordPreview4Labels['groups']>
  status?: Partial<RecordPreview4Labels['status']>
}

export interface RecordPreview4Props {
  /** Option lists of the pickers, built with the catalog builder this block exports; falls back to the default catalog. */
  catalog?: RecordPreview4Catalog
  /** Class names merged into the sheet popup. */
  className?: string
  /** Contracts the user can pick for the record. */
  contracts: readonly PropertyOption[]
  /** Courts the user can pick for the record. */
  courts: readonly PropertyOption[]
  /** ISO 4217 code that formats amounts; defaults to BRL. */
  currency?: string
  /** Returns the element that takes focus when the sheet closes; the sheet decides when it is omitted. */
  finalFocus?: () => HTMLElement | null
  /** Overrides for the visible texts; each one falls back to the default label. */
  labels?: RecordPreview4LabelsOverride
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** Called by the Expand button of the header, which renders only when this is passed. */
  onExpand?: () => void
  /** Called when the sheet opens or closes. */
  onOpenChange: (open: boolean) => void
  /** Called with the changed fields when the user edits a property in place; the app owns the record and persists the change. */
  onRecordChange: (changes: RecordPreview4Changes) => void
  /** Called by the retry action of the error state. */
  onRetry?: () => void
  /** Whether the sheet is open. */
  open: boolean
  /** People offered by the person pickers. */
  people: readonly RecordPreview4Person[]
  /** Locks every editable property. */
  readOnly?: boolean
  /** Locks only the listed properties. */
  readOnlyFields?: readonly RecordPreview4Field[]
  /** The record shown; `null` renders the not-found state under `labels.fallbackTitle`. */
  record: RecordPreview4Record | null
  /** Load state of the record; the sheet renders its loading, error and not-found states from it. Defaults to ready. */
  status?: RecordPreviewStatus
  /** Tags the user can pick for the record. */
  tags: readonly PropertyOption[]
  /** IANA time zone that formats instants; defaults to the viewer zone. */
  timeZone?: string
}
