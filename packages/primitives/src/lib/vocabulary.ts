import {
  ArchiveIcon,
  ArrowDownLeftIcon,
  ArrowsLeftRightIcon,
  ArrowUpRightIcon,
  BankIcon,
  BarcodeIcon,
  BellIcon,
  BuildingsIcon,
  CalendarBlankIcon,
  CalendarDotsIcon,
  CalendarIcon,
  CellSignalHighIcon,
  CellSignalLowIcon,
  CellSignalMediumIcon,
  ChartPieSliceIcon,
  ChatCircleTextIcon,
  CheckCircleIcon,
  CircleDashedIcon,
  CircleHalfIcon,
  CircleIcon,
  ClockCountdownIcon,
  ClockCounterClockwiseIcon,
  ColumnsIcon,
  CreditCardIcon,
  CubeIcon,
  CurrencyCircleDollarIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  FileIcon,
  FileTextIcon,
  FolderSimpleIcon,
  FunnelIcon,
  GavelIcon,
  GlobeIcon,
  GridFourIcon,
  GridNineIcon,
  HandCoinsIcon,
  HashIcon,
  type IconWeight,
  InvoiceIcon,
  LinkIcon,
  LockSimpleIcon,
  MapPinIcon,
  MinusIcon,
  MoneyIcon,
  PackageIcon,
  PhoneIcon,
  PixLogoIcon,
  ProhibitIcon,
  RadioButtonIcon,
  ReceiptIcon,
  RepeatIcon,
  RobotIcon,
  RowsIcon,
  ShapesIcon,
  SignpostIcon,
  SortAscendingIcon,
  SquaresFourIcon,
  StackIcon,
  TableIcon,
  TagIcon,
  TextTIcon,
  TreeStructureIcon,
  UserCircleIcon,
  UserIcon,
  UserPlusIcon,
  UsersIcon,
  UsersThreeIcon,
  VaultIcon,
  VideoCameraIcon,
  WalletIcon,
  WarningCircleIcon,
  WaveformIcon,
  WebhooksLogoIcon,
  WhatsappLogoIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import { type PropertyTone, propertyToneColor } from '@tc96/core/property-tone'
import {
  type AccountType,
  type ActivityIconKey,
  type AttachmentType,
  attachmentTypeAppearanceData,
  type VocabularyRegister as CoreVocabularyRegister,
  type DefaultDomainState,
  type DefaultPriorityLevel,
  type DefaultStatusCategory,
  type Direction,
  directionAppearanceData,
  domainStateCategory as domainStateCategoryData,
  type PaymentMethod,
  type PropertyIconKey,
  priorityAppearanceData,
  priorityLabels as priorityLabelData,
  priorityRank as priorityRankData,
  type ReferencePropertyKind,
  stateLabels as stateLabelData,
  statusAppearanceData,
  statusLabels as statusLabelData,
  type ViewSettingsIconKey,
  type Visibility,
} from '@tc96/core/vocabulary'
import type { ComponentType, SVGProps } from 'react'

export interface VocabularyRegister extends CoreVocabularyRegister {}

export type Registered<TKey extends string, TDefault extends string> =
  VocabularyRegister extends Record<TKey, infer TValue extends string>
    ? TValue
    : TDefault

export type StatusCategory = Registered<'statusCategory', DefaultStatusCategory>
export type DomainState = Registered<'domainState', DefaultDomainState>
export type PriorityLevel = Registered<'priorityLevel', DefaultPriorityLevel>

export const domainStateCategory = domainStateCategoryData satisfies Record<
  DomainState,
  StatusCategory
>
export const priorityLabels = priorityLabelData satisfies Record<
  PriorityLevel,
  string
>
export const priorityRank = priorityRankData satisfies Record<
  PriorityLevel,
  number
>
export const stateLabels = stateLabelData satisfies Record<DomainState, string>
export const statusLabels = statusLabelData satisfies Record<
  StatusCategory,
  string
>

export type { PropertyTone }
export type {
  AccountRole,
  AccountType,
  ActivityIconKey,
  AttachmentType,
  CollectionCountLabelKey,
  CollectionLabelKey,
  CountLabel,
  DefaultDomainState,
  DefaultPriorityLevel,
  DefaultStatusCategory,
  Direction,
  EventAvailability,
  EventCalendar,
  EventType,
  PaymentMethod,
  PropertyIconKey,
  PropertyLabelKey,
  ReferencePropertyKind,
  ViewDensityLabelKey,
  ViewLayoutLabelKey,
  ViewSettingsIconKey,
  ViewSettingsLabelKey,
  ViewStatusLabelKey,
  ViewSwitcherLabelKey,
  Visibility,
  VocabularyLabels,
} from '@tc96/core/vocabulary'
export {
  accountRoleLabels,
  accountTypeLabels,
  accountTypes,
  domainStates,
  emptyValueLabels,
  enVocabularyLabels,
  eventAvailabilityLabels,
  eventCalendarLabels,
  eventTypeLabels,
  paymentMethodLabels,
  priorityLevels,
  propertyLabels,
  ptBRVocabularyLabels,
  statusCategories,
  viewSettingsLabels,
  viewStatusLabels,
  visibilityLabels,
} from '@tc96/core/vocabulary'

export type VocabularyIcon = ComponentType<
  SVGProps<SVGSVGElement> & { weight?: IconWeight }
>

export interface VocabularyAppearance {
  icon: VocabularyIcon
  tone: PropertyTone
  weight?: IconWeight
}

// Each group names its icons itself: a lookup in one object of icons keeps all of them in every bundle that draws one.
export const statusAppearance = {
  backlog: {
    icon: CircleDashedIcon,
    tone: statusAppearanceData.backlog.tone,
  },
  blocked: {
    icon: ProhibitIcon,
    tone: statusAppearanceData.blocked.tone,
  },
  canceled: {
    icon: XCircleIcon,
    tone: statusAppearanceData.canceled.tone,
  },
  done: {
    icon: CheckCircleIcon,
    tone: statusAppearanceData.done.tone,
  },
  'in-progress': {
    icon: CircleHalfIcon,
    tone: statusAppearanceData['in-progress'].tone,
  },
  'in-review': {
    icon: ChartPieSliceIcon,
    tone: statusAppearanceData['in-review'].tone,
  },
  todo: {
    icon: CircleIcon,
    tone: statusAppearanceData.todo.tone,
  },
} as const satisfies Record<StatusCategory, VocabularyAppearance>

export const directionAppearance = {
  in: {
    icon: ArrowDownLeftIcon,
    tone: directionAppearanceData.in.tone,
  },
  none: {
    icon: ArrowsLeftRightIcon,
    tone: directionAppearanceData.none.tone,
  },
  out: {
    icon: ArrowUpRightIcon,
    tone: directionAppearanceData.out.tone,
  },
} as const satisfies Record<Direction, VocabularyAppearance>

export const visibilityIcons = {
  restricted: LockSimpleIcon,
  workspace: UsersIcon,
} as const satisfies Record<Visibility, VocabularyIcon>

export const paymentMethodIcons = {
  boleto: BarcodeIcon,
  card: CreditCardIcon,
  pix: PixLogoIcon,
} as const satisfies Record<PaymentMethod, VocabularyIcon>

export const accountTypeIcons = {
  bank: BankIcon,
  cash: MoneyIcon,
  credit_card: CreditCardIcon,
  other: VaultIcon,
} as const satisfies Record<AccountType, VocabularyIcon>

export const priorityAppearance = {
  high: {
    icon: CellSignalHighIcon,
    tone: priorityAppearanceData.high.tone,
    weight: priorityAppearanceData.high.weight,
  },
  low: {
    icon: CellSignalLowIcon,
    tone: priorityAppearanceData.low.tone,
    weight: priorityAppearanceData.low.weight,
  },
  medium: {
    icon: CellSignalMediumIcon,
    tone: priorityAppearanceData.medium.tone,
    weight: priorityAppearanceData.medium.weight,
  },
  none: {
    icon: MinusIcon,
    tone: priorityAppearanceData.none.tone,
  },
  urgent: {
    icon: WarningCircleIcon,
    tone: priorityAppearanceData.urgent.tone,
    weight: priorityAppearanceData.urgent.weight,
  },
} as const satisfies Record<PriorityLevel, VocabularyAppearance>

export const propertyIcons = {
  account: BankIcon,
  amount: CurrencyCircleDollarIcon,
  balance: WalletIcon,
  case: GavelIcon,
  category: FolderSimpleIcon,
  client: UsersIcon,
  contract: FileTextIcon,
  costCenter: TreeStructureIcon,
  date: CalendarDotsIcon,
  charge: InvoiceIcon,
  due: ClockCountdownIcon,
  dateRange: CalendarIcon,
  email: EnvelopeSimpleIcon,
  empty: CircleDashedIcon,
  feeType: ReceiptIcon,
  link: LinkIcon,
  location: MapPinIcon,
  meeting: UsersThreeIcon,
  method: HandCoinsIcon,
  person: UserIcon,
  personAdd: UserPlusIcon,
  phase: SignpostIcon,
  phone: PhoneIcon,
  priority: CellSignalHighIcon,
  private: LockSimpleIcon,
  project: CubeIcon,
  public: GlobeIcon,
  reminders: BellIcon,
  repeat: RepeatIcon,
  schedule: CalendarBlankIcon,
  status: RadioButtonIcon,
  tags: TagIcon,
  type: ShapesIcon,
  video: VideoCameraIcon,
  visibility: EyeIcon,
} as const satisfies Record<PropertyIconKey, VocabularyIcon>

export const viewSettingsIcons = {
  archive: ArchiveIcon,
  calendar: CalendarDotsIcon,
  columns: ColumnsIcon,
  density: RowsIcon,
  eye: EyeIcon,
  filter: FunnelIcon,
  gallery: SquaresFourIcon,
  grid: GridNineIcon,
  group: StackIcon,
  kanban: GridFourIcon,
  list: RowsIcon,
  number: HashIcon,
  project: CubeIcon,
  recent: ClockCounterClockwiseIcon,
  sort: SortAscendingIcon,
  table: TableIcon,
  tag: TagIcon,
  text: TextTIcon,
  user: UserIcon,
  userCircle: UserCircleIcon,
} as const satisfies Record<ViewSettingsIconKey, VocabularyIcon>

export const activityIcons = {
  automation: RobotIcon,
  calendar: CalendarDotsIcon,
  comment: ChatCircleTextIcon,
  email: EnvelopeSimpleIcon,
  webhook: WebhooksLogoIcon,
  whatsapp: WhatsappLogoIcon,
} as const satisfies Record<ActivityIconKey, VocabularyIcon>

export const referenceKindIcons = {
  account: BuildingsIcon,
  product: PackageIcon,
  record: CubeIcon,
} as const satisfies Record<ReferencePropertyKind, VocabularyIcon>

export const attachmentTypeAppearance = {
  audio: {
    icon: WaveformIcon,
    tone: attachmentTypeAppearanceData.audio.tone,
  },
  doc: {
    icon: FileIcon,
    tone: attachmentTypeAppearanceData.doc.tone,
  },
  link: {
    icon: LinkIcon,
    tone: attachmentTypeAppearanceData.link.tone,
  },
  pdf: {
    icon: FileTextIcon,
    tone: attachmentTypeAppearanceData.pdf.tone,
  },
} as const satisfies Record<AttachmentType, VocabularyAppearance>

export function statusColor(category: StatusCategory): string {
  return propertyToneColor[statusAppearance[category].tone]
}

const textTone: Partial<Record<PropertyTone, PropertyTone>> = {
  teal: 'success',
}

export function statusTextColor(category: StatusCategory): string {
  const { tone } = statusAppearance[category]
  return propertyToneColor[textTone[tone] ?? tone]
}

function isDomainState(
  value: StatusCategory | DomainState,
): value is DomainState {
  return value in domainStateCategory
}

function categoryOf(value: StatusCategory | DomainState): StatusCategory {
  return isDomainState(value) ? domainStateCategory[value] : value
}

export const domainStateAppearance = Object.fromEntries(
  (Object.keys(domainStateCategory) as DomainState[]).map(
    (state): [string, VocabularyAppearance] => [
      state,
      statusAppearance[domainStateCategory[state]],
    ],
  ),
) as Record<DomainState, VocabularyAppearance>

export function defineStatusAppearance<const TValue extends string>(
  categories: Readonly<Record<TValue, StatusCategory | DomainState>>,
): Record<TValue, VocabularyAppearance> {
  return Object.fromEntries(
    Object.entries<StatusCategory | DomainState>(categories).map(
      ([value, category]): [string, VocabularyAppearance] => [
        value,
        statusAppearance[categoryOf(category)],
      ],
    ),
  ) as Record<TValue, VocabularyAppearance>
}

export function definePriorityAppearance<const TValue extends string>(
  levels: Readonly<Record<TValue, PriorityLevel>>,
): Record<TValue, VocabularyAppearance> {
  return Object.fromEntries(
    Object.entries<PriorityLevel>(levels).map(
      ([value, level]): [string, VocabularyAppearance] => [
        value,
        priorityAppearance[level],
      ],
    ),
  ) as Record<TValue, VocabularyAppearance>
}

export interface VocabularyOption<
  TValue extends string = string,
> extends VocabularyAppearance {
  label: string
  value: TValue
}

export function createVocabularyOptions<TValue extends string>(
  values: readonly TValue[],
  appearance: Readonly<Record<TValue, VocabularyAppearance>>,
  labels: Readonly<Record<TValue, string>>,
): VocabularyOption<TValue>[] {
  return values.map((value) => ({
    ...appearance[value],
    label: labels[value],
    value,
  }))
}

export function createStatusOptions<TValue extends StatusCategory>(
  values: readonly TValue[],
  labels: Readonly<Record<TValue, string>> = statusLabels,
): VocabularyOption<TValue>[] {
  return createVocabularyOptions(values, statusAppearance, labels)
}

export function createPriorityOptions<TValue extends PriorityLevel>(
  values: readonly TValue[],
  labels: Readonly<Record<TValue, string>> = priorityLabels,
): VocabularyOption<TValue>[] {
  return createVocabularyOptions(values, priorityAppearance, labels)
}
