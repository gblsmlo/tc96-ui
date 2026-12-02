import type { PersonPropertyOption } from '@tc96/ui/patterns/properties/display/person/person-option-content'

export type LegalRecordDialogPerson = PersonPropertyOption

export type LegalRecordDialogContext = 'matters'

export type LegalRecordDialogKind = 'lawsuit' | 'matter'

export type LegalRecordDialogSource = 'origin' | 'manual' | 'oab' | 'number'

export type LegalRecordDialogMode = 'create' | 'edit'

export type LegalRecordDialogFormId =
  | 'origin'
  | 'lawsuit'
  | 'number'
  | 'oab'
  | 'matter'

export type LegalRecordDialogDataFormId = 'lawsuit' | 'number' | 'matter'

export type LegalRecordDialogInstance =
  | 'first'
  | 'second'
  | 'superior'
  | 'stf'
  | 'other'

export type LegalRecordDialogPole = 'plaintiff' | 'defendant'

export type LegalRecordDialogPartyPole =
  | 'plaintiff'
  | 'defendant'
  | 'third_party'

export type LegalRecordDialogPartyRole = 'client' | 'opposing'

export type LegalRecordDialogLookupSourceId = 'djen' | 'datajud' | 'tribunal'

export type LegalRecordDialogLookupState = 'searching' | 'done' | 'failed'

export type LegalRecordDialogOabState =
  | 'queued'
  | 'imported'
  | 'existing'
  | 'workspace'
  | 'failed'

export type LegalRecordDialogFieldId =
  | 'number'
  | 'tribunal'
  | 'action'
  | 'subject'
  | 'venue'
  | 'division'
  | 'instance'
  | 'client'
  | 'pole'
  | 'owner'
  | 'phase'
  | 'contract'
  | 'monitor'

export type LegalRecordDialogSectionId =
  | 'lawsuit'
  | 'matter'
  | 'party'
  | 'office'

export interface LegalRecordDialogLawyer {
  name: string
  number: string
  uf: string
}

export interface LegalRecordDialogParty {
  id: string
  isNew: boolean
  lawyers: readonly LegalRecordDialogLawyer[]
  name: string
  pole: LegalRecordDialogPartyPole
  role: LegalRecordDialogPartyRole | null
}

export type LegalRecordDialogValue = string | boolean | null

export type LegalRecordDialogValues = Record<
  LegalRecordDialogFieldId | 'title' | 'description',
  LegalRecordDialogValue
> & { parties: readonly LegalRecordDialogParty[] }

export interface LegalRecordDialogOption {
  id: string
  label: string
}

export interface LegalRecordDialogLookupSource {
  id: LegalRecordDialogLookupSourceId
  state: LegalRecordDialogLookupState
}

export interface LegalRecordDialogLookup {
  parties?: readonly LegalRecordDialogParty[]
  sources: readonly LegalRecordDialogLookupSource[]
  values?: Partial<LegalRecordDialogValues>
}

export interface LegalRecordDialogOabItem {
  class: string
  court: string
  lastPublication: string
  number: string
  organ: string
  publications: number
  state: LegalRecordDialogOabState | null
}

export interface LegalRecordDialogOabLawyer {
  avatarUrl?: string
  id: string
  name: string
  oabNumber: string
  uf: string
}

export interface LegalRecordDialogOabResult {
  items: readonly LegalRecordDialogOabItem[]
  oab: string
  partial?: boolean
  searchedAt: string
  status: 'idle' | 'loading' | 'ready' | 'error'
}

export type LegalRecordDialogSearch =
  | { lawyerId: string; oabNumber: string; source: 'oab'; uf: string }
  | { number: string; source: 'number' }

export interface LegalRecordDialogText {
  fallback: string
  label: string
}

export interface LegalRecordDialogSectionText {
  description: string
  title: string
}

export interface LegalRecordDialogFormText {
  createTitle: string
  editTitle: string
  saving: string
  submit: string
  submitEdit: string
  titleAncestor: string
}

export interface LegalRecordDialogOriginText {
  continue: string
  help: string
  numberLabel: string
  numberPlaceholder: string
  open: string
  options: Record<
    'oab' | 'matter' | 'manual',
    { description: string; title: string }
  >
}

export interface LegalRecordDialogOabText {
  button: string
  close: string
  columns: Record<
    | 'number'
    | 'court'
    | 'class'
    | 'organ'
    | 'lastPublication'
    | 'publications'
    | 'state',
    string
  >
  empty: string
  error: string
  heading: (oab: string, when: string, lawyer?: string) => string
  import: string
  importing: string
  loading: string
  lawyerOab: (number: string, uf: string) => string
  lawyersSubtitle: string
  lawyersTitle: string
  noLawyers: string
  partial: string
  searching: string
  select: (number: string) => string
  selectColumn: string
  states: Record<LegalRecordDialogOabState | 'none', string>
}

export interface LegalRecordDialogLabels {
  back: string
  cancel: string
  failed: string
  fields: Record<
    LegalRecordDialogFieldId | 'title' | 'description',
    LegalRecordDialogText
  >
  forms: Record<LegalRecordDialogFormId, LegalRecordDialogFormText>
  instances: Record<LegalRecordDialogInstance, string>
  monitorHint: string
  oab: LegalRecordDialogOabText
  origin: LegalRecordDialogOriginText
  partyPoles: Record<LegalRecordDialogPartyPole, string>
  parties: {
    heading: string
    lawyer: (name: string, number: string, uf: string) => string
    newPerson: string
    poleLabel: string
    remove: string
    roleLabel: string
    roles: Record<LegalRecordDialogPartyRole, string>
  }
  poles: Record<LegalRecordDialogPole, string>
  sections: Record<LegalRecordDialogSectionId, LegalRecordDialogSectionText>
  sources: {
    failed: (source: string) => string
    heading: string
    names: Record<LegalRecordDialogLookupSourceId, string>
    states: Record<'searching' | 'done', string>
  }
  statusDone: string
  statusPending: string
  statusProgress: string
  creatable: {
    create: (value: string) => string
    createEmpty: string
    empty: string
    search: string
  }
}

export interface LegalRecordDialogProps {
  /** Options of the action picker. */
  actions?: readonly LegalRecordDialogOption[]
  /** Class names merged into the dialog popup. */
  className?: string
  /** Clients the user can pick. */
  clients: readonly LegalRecordDialogPerson[]
  /** Contracts the user can pick. */
  contracts?: readonly LegalRecordDialogOption[]
  /** The record the dialog creates; the form and its fields follow it. */
  context: LegalRecordDialogContext
  /** Id of the signed-in person, preselected as the owner. */
  currentUserId?: string
  /** Divisions (varas) the user can pick. */
  divisions?: readonly string[]
  /** Numbers the app already holds; a lookup of one of them offers to open it instead of creating it. */
  heldNumbers?: readonly string[]
  /** The kind of record the dialog creates. */
  kind: LegalRecordDialogKind
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<LegalRecordDialogLabels>
  /** Lawyers offered by the OAB import step. */
  lawyers: readonly LegalRecordDialogOabLawyer[]
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** The result of a lookup by number, fed back by the app after `onSearch`. */
  lookup?: LegalRecordDialogLookup
  /** Phases the user can pick for a matter. */
  matterPhases?: readonly LegalRecordDialogOption[]
  /** The result of an OAB lookup, fed back by the app after `onSearch`. */
  oab?: LegalRecordDialogOabResult
  /** Largest number of lawsuits the user can select in one import; defaults to 50. */
  oabLimit?: number
  /** Called with the selected numbers by the import button of the OAB step. */
  onImport?: (numbers: readonly string[]) => void | Promise<void>
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Called with the number when the user opens a lawsuit the app already holds. */
  onOpenHeld?: (number: string) => void
  /** Called with the values when the user submits; the app saves them. */
  onSave: (
    values: LegalRecordDialogValues,
    meta: { mode: LegalRecordDialogMode; source: 'manual' | 'number' },
  ) => void | Promise<void>
  /** Called with the query when the user searches by number or OAB; the app answers through `lookup` or `oab`. */
  onSearch?: (query: LegalRecordDialogSearch) => void | Promise<void>
  /** Whether the dialog is open. */
  open: boolean
  /** People who can own the record. */
  owners: readonly LegalRecordDialogPerson[]
  /** Phases the user can pick for a lawsuit. */
  phases: readonly LegalRecordDialogOption[]
  /** The step the dialog opens on: the origin choice, the manual form, the lookup by number or the OAB import. */
  source?: LegalRecordDialogSource
  /** Subjects the user can pick. */
  subjects?: readonly LegalRecordDialogOption[]
  /** IANA time zone that formats dates; defaults to the viewer zone. */
  timeZone?: string
  /** Decides whether a typed number is valid; defaults to the CNJ check digits. */
  validateNumber?: (number: string) => boolean
  /** Values that fill the form; passing them turns the create dialog into the edit dialog. */
  values?: Partial<LegalRecordDialogValues>
  /** Venues (foros) the user can pick. */
  venues?: readonly string[]
}
