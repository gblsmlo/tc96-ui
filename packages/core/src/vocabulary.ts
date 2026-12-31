import { vocabulary as enVocabularyLabels } from '@tc96/locales/en/vocabulary'

import type { PropertyTone } from './property-tone'

// oxlint-disable-next-line typescript/no-empty-object-type -- consumers augment this interface to widen the keys
export interface VocabularyRegister {}

export type Registered<TKey extends string, TDefault extends string> =
  VocabularyRegister extends Record<TKey, infer TValue extends string>
    ? TValue
    : TDefault

export const vocabularyIconNames = [
  'ArchiveIcon',
  'ArrowDownLeftIcon',
  'ArrowUpRightIcon',
  'ArrowsLeftRightIcon',
  'BankIcon',
  'BarcodeIcon',
  'BellIcon',
  'BuildingsIcon',
  'CalendarBlankIcon',
  'CalendarDotsIcon',
  'CalendarIcon',
  'CellSignalHighIcon',
  'CellSignalLowIcon',
  'CellSignalMediumIcon',
  'ChartPieSliceIcon',
  'ChatCircleTextIcon',
  'CheckCircleIcon',
  'CircleDashedIcon',
  'CircleHalfIcon',
  'CircleIcon',
  'ClockCountdownIcon',
  'ClockCounterClockwiseIcon',
  'ColumnsIcon',
  'CreditCardIcon',
  'CubeIcon',
  'CurrencyCircleDollarIcon',
  'EnvelopeSimpleIcon',
  'EyeIcon',
  'FileIcon',
  'FileTextIcon',
  'FolderSimpleIcon',
  'FunnelIcon',
  'GavelIcon',
  'GlobeIcon',
  'GridFourIcon',
  'GridNineIcon',
  'HandCoinsIcon',
  'HashIcon',
  'InvoiceIcon',
  'LinkIcon',
  'LockSimpleIcon',
  'MapPinIcon',
  'MinusIcon',
  'MoneyIcon',
  'PackageIcon',
  'PhoneIcon',
  'PixLogoIcon',
  'ProhibitIcon',
  'RadioButtonIcon',
  'ReceiptIcon',
  'RepeatIcon',
  'RobotIcon',
  'RowsIcon',
  'ShapesIcon',
  'SignpostIcon',
  'SortAscendingIcon',
  'SquaresFourIcon',
  'StackIcon',
  'TableIcon',
  'TagIcon',
  'TextTIcon',
  'TreeStructureIcon',
  'UserCircleIcon',
  'UserIcon',
  'UserPlusIcon',
  'UsersIcon',
  'UsersThreeIcon',
  'VaultIcon',
  'VideoCameraIcon',
  'WalletIcon',
  'WarningCircleIcon',
  'WaveformIcon',
  'WebhooksLogoIcon',
  'WhatsappLogoIcon',
  'XCircleIcon',
] as const

export type VocabularyIconName = (typeof vocabularyIconNames)[number]

export interface VocabularyAppearanceData {
  icon: VocabularyIconName
  tone: PropertyTone
  weight?: 'fill'
}

export type DefaultStatusCategory =
  | 'backlog'
  | 'blocked'
  | 'canceled'
  | 'done'
  | 'in-progress'
  | 'in-review'
  | 'todo'

export type StatusCategory = Registered<'statusCategory', DefaultStatusCategory>

export type DefaultDomainState =
  | 'active'
  | 'closed'
  | 'defaulting'
  | 'divergent'
  | 'draft'
  | 'drafting'
  | 'expired'
  | 'failed'
  | 'filed'
  | 'idle'
  | 'inactive'
  | 'lost'
  | 'noAction'
  | 'off'
  | 'offline'
  | 'online'
  | 'open'
  | 'overdue'
  | 'paid'
  | 'paused'
  | 'pending'
  | 'proposed'
  | 'prospect'
  | 'published'
  | 'reconciled'
  | 'refunded'
  | 'renegotiated'
  | 'running'
  | 'signed'
  | 'won'

export type DomainState = Registered<'domainState', DefaultDomainState>

export type Direction = 'in' | 'none' | 'out'

export type PaymentMethod = 'boleto' | 'card' | 'pix'

export type AccountType = 'bank' | 'cash' | 'credit_card' | 'other'

export type DefaultPriorityLevel = 'high' | 'low' | 'medium' | 'none' | 'urgent'

export type PriorityLevel = Registered<'priorityLevel', DefaultPriorityLevel>

export type AttachmentType = 'audio' | 'doc' | 'link' | 'pdf'

export type ReferencePropertyKind = 'account' | 'product' | 'record'

export const statusCategories: readonly StatusCategory[] = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
  'canceled',
  'blocked',
]

export const statusAppearanceData = {
  backlog: { icon: 'CircleDashedIcon', tone: 'neutral' },
  blocked: { icon: 'ProhibitIcon', tone: 'danger' },
  canceled: { icon: 'XCircleIcon', tone: 'neutral' },
  done: { icon: 'CheckCircleIcon', tone: 'teal' },
  'in-progress': { icon: 'CircleHalfIcon', tone: 'purple' },
  'in-review': { icon: 'ChartPieSliceIcon', tone: 'warning' },
  todo: { icon: 'CircleIcon', tone: 'neutral' },
} as const satisfies Record<StatusCategory, VocabularyAppearanceData>

export const domainStateCategory = {
  active: 'in-progress',
  closed: 'done',
  defaulting: 'blocked',
  divergent: 'blocked',
  draft: 'backlog',
  drafting: 'in-progress',
  expired: 'blocked',
  failed: 'blocked',
  filed: 'done',
  idle: 'backlog',
  inactive: 'canceled',
  lost: 'blocked',
  noAction: 'canceled',
  off: 'canceled',
  offline: 'canceled',
  online: 'done',
  open: 'todo',
  overdue: 'blocked',
  paid: 'done',
  paused: 'todo',
  pending: 'todo',
  proposed: 'backlog',
  prospect: 'backlog',
  published: 'done',
  reconciled: 'done',
  refunded: 'canceled',
  renegotiated: 'in-review',
  running: 'in-progress',
  signed: 'done',
  won: 'done',
} as const satisfies Record<DomainState, StatusCategory>

export const domainStates = Object.keys(domainStateCategory) as DomainState[]

export const directionAppearanceData = {
  in: { icon: 'ArrowDownLeftIcon', tone: 'success' },
  none: { icon: 'ArrowsLeftRightIcon', tone: 'neutral' },
  out: { icon: 'ArrowUpRightIcon', tone: 'danger' },
} as const satisfies Record<Direction, VocabularyAppearanceData>

export const paymentMethodIconName = {
  boleto: 'BarcodeIcon',
  card: 'CreditCardIcon',
  pix: 'PixLogoIcon',
} as const satisfies Record<PaymentMethod, VocabularyIconName>

export const accountTypes: readonly AccountType[] = [
  'bank',
  'cash',
  'credit_card',
  'other',
]

export const accountTypeIconName = {
  bank: 'BankIcon',
  cash: 'MoneyIcon',
  credit_card: 'CreditCardIcon',
  other: 'VaultIcon',
} as const satisfies Record<AccountType, VocabularyIconName>

export const priorityLevels: readonly PriorityLevel[] = [
  'urgent',
  'high',
  'medium',
  'low',
  'none',
]

export const priorityAppearanceData = {
  high: { icon: 'CellSignalHighIcon', tone: 'warning', weight: 'fill' },
  low: { icon: 'CellSignalLowIcon', tone: 'neutral', weight: 'fill' },
  medium: { icon: 'CellSignalMediumIcon', tone: 'info', weight: 'fill' },
  none: { icon: 'MinusIcon', tone: 'neutral' },
  urgent: { icon: 'WarningCircleIcon', tone: 'danger', weight: 'fill' },
} as const satisfies Record<PriorityLevel, VocabularyAppearanceData>

export const priorityRank = {
  high: 3,
  low: 1,
  medium: 2,
  none: 0,
  urgent: 4,
} as const satisfies Record<PriorityLevel, number>

export const propertyIconName = {
  account: 'BankIcon',
  amount: 'CurrencyCircleDollarIcon',
  balance: 'WalletIcon',
  case: 'GavelIcon',
  category: 'FolderSimpleIcon',
  client: 'UsersIcon',
  contract: 'FileTextIcon',
  costCenter: 'TreeStructureIcon',
  date: 'CalendarDotsIcon',
  charge: 'InvoiceIcon',
  due: 'ClockCountdownIcon',
  dateRange: 'CalendarIcon',
  email: 'EnvelopeSimpleIcon',
  empty: 'CircleDashedIcon',
  feeType: 'ReceiptIcon',
  link: 'LinkIcon',
  location: 'MapPinIcon',
  meeting: 'UsersThreeIcon',
  method: 'HandCoinsIcon',
  person: 'UserIcon',
  personAdd: 'UserPlusIcon',
  phase: 'SignpostIcon',
  phone: 'PhoneIcon',
  priority: 'CellSignalHighIcon',
  private: 'LockSimpleIcon',
  project: 'CubeIcon',
  public: 'GlobeIcon',
  reminders: 'BellIcon',
  repeat: 'RepeatIcon',
  schedule: 'CalendarBlankIcon',
  status: 'RadioButtonIcon',
  tags: 'TagIcon',
  type: 'ShapesIcon',
  video: 'VideoCameraIcon',
  visibility: 'EyeIcon',
} as const satisfies Record<string, VocabularyIconName>

export type PropertyIconKey = keyof typeof propertyIconName

export const visibilityIconName = {
  restricted: 'LockSimpleIcon',
  workspace: 'UsersIcon',
} as const satisfies Record<Visibility, VocabularyIconName>

export const viewSettingsIconName = {
  archive: 'ArchiveIcon',
  calendar: 'CalendarDotsIcon',
  columns: 'ColumnsIcon',
  density: 'RowsIcon',
  eye: 'EyeIcon',
  filter: 'FunnelIcon',
  gallery: 'SquaresFourIcon',
  grid: 'GridNineIcon',
  group: 'StackIcon',
  kanban: 'GridFourIcon',
  list: 'RowsIcon',
  number: 'HashIcon',
  project: 'CubeIcon',
  recent: 'ClockCounterClockwiseIcon',
  sort: 'SortAscendingIcon',
  table: 'TableIcon',
  tag: 'TagIcon',
  text: 'TextTIcon',
  user: 'UserIcon',
  userCircle: 'UserCircleIcon',
} as const satisfies Record<string, VocabularyIconName>

export type ViewSettingsIconKey = keyof typeof viewSettingsIconName

export const activityIconName = {
  automation: 'RobotIcon',
  calendar: 'CalendarDotsIcon',
  comment: 'ChatCircleTextIcon',
  email: 'EnvelopeSimpleIcon',
  webhook: 'WebhooksLogoIcon',
  whatsapp: 'WhatsappLogoIcon',
} as const satisfies Record<string, VocabularyIconName>

export type ActivityIconKey = keyof typeof activityIconName

export const referenceKindIconName = {
  account: 'BuildingsIcon',
  product: 'PackageIcon',
  record: 'CubeIcon',
} as const satisfies Record<ReferencePropertyKind, VocabularyIconName>

export const attachmentTypeAppearanceData = {
  audio: { icon: 'WaveformIcon', tone: 'warning' },
  doc: { icon: 'FileIcon', tone: 'info' },
  link: { icon: 'LinkIcon', tone: 'neutral' },
  pdf: { icon: 'FileTextIcon', tone: 'danger' },
} as const satisfies Record<AttachmentType, VocabularyAppearanceData>

export type PropertyLabelKey =
  | 'account'
  | 'amount'
  | 'assignees'
  | 'availability'
  | 'balance'
  | 'calendar'
  | 'case'
  | 'category'
  | 'charge'
  | 'client'
  | 'company'
  | 'contract'
  | 'costCenter'
  | 'createdAt'
  | 'due'
  | 'dueDate'
  | 'email'
  | 'end'
  | 'entryKind'
  | 'feeType'
  | 'guests'
  | 'id'
  | 'lawsuit'
  | 'location'
  | 'matter'
  | 'method'
  | 'notes'
  | 'owner'
  | 'phase'
  | 'phone'
  | 'priority'
  | 'project'
  | 'schedule'
  | 'source'
  | 'stage'
  | 'start'
  | 'status'
  | 'tags'
  | 'taxId'
  | 'team'
  | 'type'
  | 'updatedAt'
  | 'visibility'

export type AccountRole = 'counterpart' | 'destination' | 'origin'

export type Visibility = 'restricted' | 'workspace'

export type EventType = 'call' | 'meeting' | 'video'

export type EventAvailability = 'busy' | 'free'

export type EventCalendar = 'appointments' | 'personal' | 'sales'

export type ViewSettingsLabelKey =
  | 'anyValue'
  | 'clearFilters'
  | 'columns'
  | 'density'
  | 'display'
  | 'filterCount'
  | 'filters'
  | 'groupBy'
  | 'noGrouping'
  | 'organizeBy'
  | 'properties'
  | 'reset'
  | 'savePreference'
  | 'showAllColumns'
  | 'showSubRecords'
  | 'sortBy'
  | 'sortDescending'

export type ViewStatusLabelKey =
  | 'empty'
  | 'emptyColumn'
  | 'emptyFiltered'
  | 'emptyGroup'
  | 'errorDescription'
  | 'errorTitle'
  | 'loadingAppointment'
  | 'loadingCard'
  | 'loadingItem'
  | 'loadingRow'
  | 'retry'

export type ViewSwitcherLabelKey =
  | 'create'
  | 'delete'
  | 'duplicate'
  | 'empty'
  | 'modified'
  | 'options'
  | 'rename'
  | 'savedViews'
  | 'search'
  | 'searchPlaceholder'
  | 'trigger'
  | 'update'

export type CollectionLabelKey =
  | 'actions'
  | 'addSubRecord'
  | 'allDay'
  | 'cancel'
  | 'clearSelection'
  | 'close'
  | 'collapseGroup'
  | 'collapseRecord'
  | 'create'
  | 'createSubRecord'
  | 'createSubRecordOne'
  | 'expandGroup'
  | 'expandRecord'
  | 'favorite'
  | 'favorited'
  | 'favorites'
  | 'firstPage'
  | 'kanbanColumn'
  | 'lastPage'
  | 'moreActions'
  | 'moveRecord'
  | 'newSubRecord'
  | 'nextPage'
  | 'noGroupValue'
  | 'openRecord'
  | 'pageRange'
  | 'pageSize'
  | 'pagination'
  | 'pin'
  | 'pinned'
  | 'previousPage'
  | 'recordActions'
  | 'reorderCancel'
  | 'reorderColumn'
  | 'reorderDrop'
  | 'reorderHandle'
  | 'reorderInstructions'
  | 'reorderOver'
  | 'reorderStart'
  | 'search'
  | 'selectAll'
  | 'selectRecord'
  | 'selectionActions'
  | 'showAllRecords'
  | 'subRecordDescription'
  | 'subRecordTitle'
  | 'subRecordsOf'
  | 'subRecordDraft'
  | 'subRecordDraftCompleted'
  | 'toolbar'
  | 'unfavorite'
  | 'unpin'
  | 'viewSubRecords'

export type CollectionCountLabelKey =
  'checklistProgress' | 'selectedCount' | 'showMoreRecords' | 'viewCount'

export type ViewLayoutLabelKey =
  'calendar' | 'datagrid' | 'datatable' | 'gallery' | 'kanban' | 'list'

export type ViewDensityLabelKey = 'comfortable' | 'compact' | 'medium'

export interface CountLabel {
  one: string
  other: string
}

export interface VocabularyLabels {
  accountRole: Record<AccountRole, (account: string) => string>
  accountType: Record<AccountType, string>
  collection: Record<CollectionLabelKey, string>
  collectionCount: Record<CollectionCountLabelKey, CountLabel>
  emptyValue: {
    display: (property: string) => string
    placeholder: (property: string) => string
  }
  eventAvailability: Record<EventAvailability, string>
  eventCalendar: Record<EventCalendar, string>
  eventType: Record<EventType, string>
  paymentMethod: Record<PaymentMethod, string>
  priority: Record<PriorityLevel, string>
  property: Record<PropertyLabelKey, string>
  state: Record<DomainState, string>
  status: Record<StatusCategory, string>
  viewDensity: Record<ViewDensityLabelKey, string>
  viewLayout: Record<ViewLayoutLabelKey, string>
  viewSettings: Record<ViewSettingsLabelKey, string>
  viewStatus: Record<ViewStatusLabelKey, string>
  viewSwitcher: Record<ViewSwitcherLabelKey, string>
  visibility: Record<Visibility, string>
}

export { enVocabularyLabels }

export const statusLabels = enVocabularyLabels.status

export const priorityLabels = enVocabularyLabels.priority

export const propertyLabels = enVocabularyLabels.property

export const stateLabels = enVocabularyLabels.state

export const paymentMethodLabels = enVocabularyLabels.paymentMethod

export const accountRoleLabels = enVocabularyLabels.accountRole

export const accountTypeLabels = enVocabularyLabels.accountType

export const emptyValueLabels = enVocabularyLabels.emptyValue

export const viewSettingsLabels = enVocabularyLabels.viewSettings

export const viewStatusLabels = enVocabularyLabels.viewStatus

export const visibilityLabels = enVocabularyLabels.visibility

export const eventTypeLabels = enVocabularyLabels.eventType

export const eventAvailabilityLabels = enVocabularyLabels.eventAvailability

export const eventCalendarLabels = enVocabularyLabels.eventCalendar
