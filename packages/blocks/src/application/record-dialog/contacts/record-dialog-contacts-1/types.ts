import type {
  EmailPropertyLabels,
  PhonePropertyLabels,
  PropertyOption,
  TagsPropertyLabels,
  TextPropertyLabels,
} from '@tc96/patterns/properties/core'

export type RecordDialogContacts1Stage =
  'none' | 'qualified' | 'customer' | 'inactive'

export type RecordDialogContacts1DocumentType = 'cpf' | 'cnpj'

export type RecordDialogContacts1Tag =
  'decision-maker' | 'referral' | 'event' | 'newsletter' | 'vip'

export type RecordDialogContacts1OptionalProperty =
  'stage' | 'tags' | 'company' | 'role'

export interface RecordDialogContacts1Values {
  company: string
  description: string
  document?: string
  documentType?: RecordDialogContacts1DocumentType
  emails: string[]
  name: string
  phones: string[]
  role: string
  stage: RecordDialogContacts1Stage
  tags: RecordDialogContacts1Tag[]
}

export interface RecordDialogContacts1CreatableLabels {
  create: (draft: string) => string
  createEmpty: string
  empty: string
  list: string
  search: string
  searchPlaceholder: string
}

export interface RecordDialogContacts1Labels {
  cancel: string
  /** Accessible name of the close button; without it the name is "Close". */
  close?: string
  company: string
  companyLabels: RecordDialogContacts1CreatableLabels
  createMore: string
  description: string
  descriptionPlaceholder: string
  document: string
  documentTypeCnpj: string
  documentTypeCpf: string
  documentTypeLabel: string
  email: string
  emailLabels: EmailPropertyLabels
  emailPlaceholder: string
  morePropertiesLabel: string
  name: string
  namePlaceholder: string
  phone: string
  phoneLabels: PhonePropertyLabels
  phonePlaceholder: string
  role: string
  roleLabels: RecordDialogContacts1CreatableLabels
  saveFailed: string
  stage: string
  stageCustomer: string
  stageInactive: string
  stageNone: string
  stageQualified: string
  submit: string
  submitting: string
  tagPlaceholder: string
  tags: string
  tagsLabels: TagsPropertyLabels
  text: Partial<TextPropertyLabels>
  titleAncestor: string
  titleText: string
}

export interface RecordDialogContacts1Props {
  /** Class names merged into the dialog popup. */
  className?: string
  /** Companies offered by the company picker; the user can add a new one. */
  companies: readonly string[]
  /** Options of the document type picker. */
  documentTypeOptions?: readonly PropertyOption[]
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialogContacts1Labels>
  /** Called with the values when the user submits; the app saves them. */
  onCreate: (values: RecordDialogContacts1Values) => void | Promise<void>
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
  /** Roles offered by the role picker; the user can add a new one. */
  roles: readonly string[]
  /** Options of the stage picker. */
  stageOptions?: readonly PropertyOption[]
  /** Tags the user can pick. */
  tagOptions?: readonly PropertyOption<RecordDialogContacts1Tag>[]
}
