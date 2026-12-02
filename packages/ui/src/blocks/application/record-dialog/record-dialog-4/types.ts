import type {
  EmailPropertyLabels,
  PhonePropertyLabels,
  PropertyOption,
  TagsPropertyLabels,
  TextPropertyLabels,
} from '@tc96/ui/patterns/properties/core'

export type RecordDialog4Stage = 'none' | 'qualified' | 'customer' | 'inactive'

export type RecordDialog4DocumentType = 'cpf' | 'cnpj'

export type RecordDialog4Tag =
  | 'decision-maker'
  | 'referral'
  | 'event'
  | 'newsletter'
  | 'vip'

export type RecordDialog4OptionalProperty =
  | 'stage'
  | 'tags'
  | 'company'
  | 'role'

export interface RecordDialog4Values {
  company: string
  description: string
  document?: string
  documentType?: RecordDialog4DocumentType
  emails: string[]
  name: string
  phones: string[]
  role: string
  stage: RecordDialog4Stage
  tags: RecordDialog4Tag[]
}

export interface RecordDialog4CreatableLabels {
  create: (draft: string) => string
  createEmpty: string
  empty: string
  list: string
  search: string
  searchPlaceholder: string
}

export interface RecordDialog4Labels {
  cancel: string
  company: string
  companyLabels: RecordDialog4CreatableLabels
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
  roleLabels: RecordDialog4CreatableLabels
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

export interface RecordDialog4Props {
  /** Class names merged into the dialog popup. */
  className?: string
  /** Companies offered by the company picker; the user can add a new one. */
  companies: readonly string[]
  /** Options of the document type picker. */
  documentTypeOptions?: readonly PropertyOption[]
  /** Overrides for the visible texts, merged over the defaults. */
  labels?: Partial<RecordDialog4Labels>
  /** Called with the values when the user submits; the app saves them. */
  onCreate: (values: RecordDialog4Values) => void | Promise<void>
  /** Called when the dialog asks to open or close. */
  onOpenChange: (open: boolean) => void
  /** Whether the dialog is open. */
  open: boolean
  /** Roles offered by the role picker; the user can add a new one. */
  roles: readonly string[]
  /** Options of the stage picker. */
  stageOptions?: readonly PropertyOption[]
  /** Tags the user can pick. */
  tagOptions?: readonly PropertyOption<RecordDialog4Tag>[]
}
