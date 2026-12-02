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
  actions?: readonly LegalRecordDialogOption[]
  className?: string
  clients: readonly LegalRecordDialogPerson[]
  contracts?: readonly LegalRecordDialogOption[]
  context: LegalRecordDialogContext
  currentUserId?: string
  divisions?: readonly string[]
  heldNumbers?: readonly string[]
  initialValues?: Partial<LegalRecordDialogValues>
  kind: LegalRecordDialogKind
  labels?: Partial<LegalRecordDialogLabels>
  lawyers: readonly LegalRecordDialogOabLawyer[]
  locale?: string
  lookup?: LegalRecordDialogLookup
  matterPhases?: readonly LegalRecordDialogOption[]
  oab?: LegalRecordDialogOabResult
  oabLimit?: number
  onBack?: (values: LegalRecordDialogValues) => void
  onImport?: (numbers: readonly string[]) => void | Promise<void>
  onOpenChange: (open: boolean) => void
  onOpenHeld?: (number: string) => void
  onSave: (
    values: LegalRecordDialogValues,
    meta: { mode: LegalRecordDialogMode; source: 'manual' | 'number' },
  ) => void | Promise<void>
  onSearch?: (query: LegalRecordDialogSearch) => void | Promise<void>
  open: boolean
  owners: readonly LegalRecordDialogPerson[]
  phases: readonly LegalRecordDialogOption[]
  source?: LegalRecordDialogSource
  subjects?: readonly LegalRecordDialogOption[]
  timeZone?: string
  validateNumber?: (number: string) => boolean
  values?: Partial<LegalRecordDialogValues>
  venues?: readonly string[]
}
