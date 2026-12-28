import type { PersonPropertyOption } from '@tc96/patterns/properties/display/person/person-option-content'

export type RecordDialogLegal1Person = PersonPropertyOption

export type RecordDialogLegal1Kind = 'lawsuit' | 'matter'

export type RecordDialogLegal1Source = 'origin' | 'manual' | 'oab' | 'number'

export type RecordDialogLegal1Mode = 'create' | 'edit'

export type RecordDialogLegal1FormId =
  'origin' | 'lawsuit' | 'number' | 'oab' | 'matter'

export type RecordDialogLegal1DataFormId = 'lawsuit' | 'number' | 'matter'

export type RecordDialogLegal1Instance =
  'first' | 'second' | 'superior' | 'stf' | 'other'

export type RecordDialogLegal1Pole = 'plaintiff' | 'defendant'

export type RecordDialogLegal1PartyPole =
  'plaintiff' | 'defendant' | 'third_party'

export type RecordDialogLegal1PartyRole = 'client' | 'opposing'

export type RecordDialogLegal1LookupSourceId = 'djen' | 'datajud' | 'tribunal'

export type RecordDialogLegal1LookupState = 'searching' | 'done' | 'failed'

export type RecordDialogLegal1OabState =
  'queued' | 'imported' | 'existing' | 'workspace' | 'failed'

export type RecordDialogLegal1FieldId =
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

export type RecordDialogLegal1SectionId =
  'lawsuit' | 'matter' | 'party' | 'office'

export interface RecordDialogLegal1Lawyer {
  name: string
  number: string
  uf: string
}

export interface RecordDialogLegal1Party {
  id: string
  isNew: boolean
  lawyers: readonly RecordDialogLegal1Lawyer[]
  name: string
  pole: RecordDialogLegal1PartyPole
  role: RecordDialogLegal1PartyRole | null
}

export type RecordDialogLegal1Value = string | boolean | null

export type RecordDialogLegal1Values = Record<
  RecordDialogLegal1FieldId | 'title' | 'description',
  RecordDialogLegal1Value
> & { parties: readonly RecordDialogLegal1Party[] }

export interface RecordDialogLegal1Option {
  id: string
  label: string
}

export interface RecordDialogLegal1LookupSource {
  id: RecordDialogLegal1LookupSourceId
  state: RecordDialogLegal1LookupState
}

export interface RecordDialogLegal1Lookup {
  parties?: readonly RecordDialogLegal1Party[]
  sources: readonly RecordDialogLegal1LookupSource[]
  values?: Partial<RecordDialogLegal1Values>
}

export interface RecordDialogLegal1OabItem {
  class: string
  court: string
  lastPublication: string
  number: string
  organ: string
  publications: number
  state: RecordDialogLegal1OabState | null
}

export interface RecordDialogLegal1OabLawyer {
  avatarUrl?: string
  id: string
  name: string
  oabNumber: string
  uf: string
}

export interface RecordDialogLegal1OabResult {
  items: readonly RecordDialogLegal1OabItem[]
  oab: string
  partial?: boolean
  searchedAt: string
  status: 'idle' | 'loading' | 'ready' | 'error'
}

export type RecordDialogLegal1Search =
  | { lawyerId: string; oabNumber: string; source: 'oab'; uf: string }
  | { number: string; source: 'number' }

export interface RecordDialogLegal1Text {
  fallback: string
  label: string
}

export interface RecordDialogLegal1SectionText {
  /** Shown under the title until a row of the section has something to sum up. */
  description: string
  title: string
}

export interface RecordDialogLegal1FormText {
  createTitle: string
  editTitle: string
  saving: string
  submit: string
  submitEdit: string
  titleAncestor: string
  /** Asks for the title in the empty headline; without it the text is `fields.title.fallback`. */
  titlePlaceholder?: string
}

export interface RecordDialogLegal1OriginText {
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

export interface RecordDialogLegal1OabText {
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
  states: Record<RecordDialogLegal1OabState | 'none', string>
}

export interface RecordDialogLegal1Labels {
  back: string
  cancel: string
  /** Accessible name of the close button; without it the name is "Close". */
  close?: string
  failed: string
  fields: Record<
    RecordDialogLegal1FieldId | 'title' | 'description',
    RecordDialogLegal1Text
  >
  forms: Record<RecordDialogLegal1FormId, RecordDialogLegal1FormText>
  instances: Record<RecordDialogLegal1Instance, string>
  monitorHint: string
  oab: RecordDialogLegal1OabText
  origin: RecordDialogLegal1OriginText
  partyPoles: Record<RecordDialogLegal1PartyPole, string>
  parties: {
    heading: string
    lawyer: (name: string, number: string, uf: string) => string
    newPerson: string
    poleLabel: string
    remove: string
    roleLabel: string
    roles: Record<RecordDialogLegal1PartyRole, string>
  }
  poles: Record<RecordDialogLegal1Pole, string>
  sections: Record<RecordDialogLegal1SectionId, RecordDialogLegal1SectionText>
  sources: {
    failed: (source: string) => string
    heading: string
    names: Record<RecordDialogLegal1LookupSourceId, string>
    states: Record<'searching' | 'done', string>
  }
  creatable: {
    create: (value: string) => string
    createEmpty: string
    empty: string
    search: string
  }
}

export interface RecordDialogLegal1Props {
  /** Options of the action picker. */
  actions?: readonly RecordDialogLegal1Option[]
  /** Class names merged into the dialog popup. */
  className?: string
  /** Clients the user can pick. */
  clients: readonly RecordDialogLegal1Person[]
  /** Contracts the user can pick. */
  contracts?: readonly RecordDialogLegal1Option[]
  /** Id of the signed-in person, preselected as the owner. */
  currentUserId?: string
  /** Divisions (varas) the user can pick. */
  divisions?: readonly string[]
  /** Numbers the app already holds; a lookup of one of them offers to open it instead of creating it. */
  heldNumbers?: readonly string[]
  /** The record the dialog creates or edits: a lawsuit or a matter with no lawsuit. The origin step offers both. */
  kind: RecordDialogLegal1Kind
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialogLegal1Labels>
  /** Lawyers offered by the OAB import step. */
  lawyers: readonly RecordDialogLegal1OabLawyer[]
  /** BCP 47 locale that formats dates and numbers. */
  locale?: string
  /** The result of a lookup by number, fed back by the app after `onSearch`. */
  lookup?: RecordDialogLegal1Lookup
  /** Phases the user can pick for a matter. */
  matterPhases?: readonly RecordDialogLegal1Option[]
  /** The result of an OAB lookup, fed back by the app after `onSearch`. */
  oab?: RecordDialogLegal1OabResult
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
    values: RecordDialogLegal1Values,
    meta: { mode: RecordDialogLegal1Mode; source: 'manual' | 'number' },
  ) => void | Promise<void>
  /** Called with the query when the user searches by number or OAB; the app answers through `lookup` or `oab`. */
  onSearch?: (query: RecordDialogLegal1Search) => void | Promise<void>
  /** Whether the dialog is open. */
  open: boolean
  /** People who can own the record. */
  owners: readonly RecordDialogLegal1Person[]
  /** Phases the user can pick for a lawsuit. */
  phases: readonly RecordDialogLegal1Option[]
  /** The step the dialog opens on: the origin choice, the manual form, the lookup by number or the OAB import. */
  source?: RecordDialogLegal1Source
  /** Subjects the user can pick. */
  subjects?: readonly RecordDialogLegal1Option[]
  /** IANA time zone that formats dates; defaults to the viewer zone. */
  timeZone?: string
  /** Decides whether a typed number is valid; defaults to the CNJ check digits. */
  validateNumber?: (number: string) => boolean
  /** Values that fill the form; passing them turns the create dialog into the edit dialog. */
  values?: Partial<RecordDialogLegal1Values>
  /** Venues (foros) the user can pick. */
  venues?: readonly string[]
}
