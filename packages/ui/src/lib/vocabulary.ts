import {
  BuildingsIcon,
  CalendarBlankIcon,
  CalendarDotsIcon,
  CalendarIcon,
  CellSignalHighIcon,
  CellSignalLowIcon,
  CellSignalMediumIcon,
  ChartPieSliceIcon,
  CheckCircleIcon,
  CircleDashedIcon,
  CircleHalfIcon,
  CircleIcon,
  CubeIcon,
  EnvelopeSimpleIcon,
  FileIcon,
  FileTextIcon,
  LinkIcon,
  MapPinIcon,
  MinusIcon,
  PackageIcon,
  PhoneIcon,
  ProhibitIcon,
  RadioButtonIcon,
  ShapesIcon,
  TagIcon,
  UserIcon,
  UserPlusIcon,
  UsersThreeIcon,
  VideoCameraIcon,
  WarningCircleIcon,
  WaveformIcon,
  XCircleIcon,
  type IconWeight,
} from '@phosphor-icons/react'
import {
  type PropertyTone,
  propertyToneColor,
} from '@tc96/ui/lib/property-tone'
import type { ComponentType, SVGProps } from 'react'

export type { PropertyTone }

export interface VocabularyRegister {}

export type Registered<
  TKey extends string,
  TDefault extends string,
> = VocabularyRegister extends Record<TKey, infer TValue extends string>
  ? TValue
  : TDefault

export type VocabularyIcon = ComponentType<
  SVGProps<SVGSVGElement> & { weight?: IconWeight }
>

export interface VocabularyAppearance {
  icon: VocabularyIcon
  tone: PropertyTone
  weight?: IconWeight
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

export const statusCategories: readonly StatusCategory[] = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
  'canceled',
  'blocked',
]

export const statusAppearance = {
  backlog: { icon: CircleDashedIcon, tone: 'neutral' },
  blocked: { icon: ProhibitIcon, tone: 'danger' },
  canceled: { icon: XCircleIcon, tone: 'neutral' },
  done: { icon: CheckCircleIcon, tone: 'teal' },
  'in-progress': { icon: CircleHalfIcon, tone: 'purple' },
  'in-review': { icon: ChartPieSliceIcon, tone: 'warning' },
  todo: { icon: CircleIcon, tone: 'neutral' },
} as const satisfies Record<StatusCategory, VocabularyAppearance>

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

export function defineStatusAppearance<const TValue extends string>(
  categories: Readonly<Record<TValue, StatusCategory>>,
): Record<TValue, VocabularyAppearance> {
  return Object.fromEntries(
    Object.entries<StatusCategory>(categories).map(
      ([value, category]): [string, VocabularyAppearance] => [
        value,
        statusAppearance[category],
      ],
    ),
  ) as Record<TValue, VocabularyAppearance>
}

export type DefaultPriorityLevel = 'high' | 'low' | 'medium' | 'none' | 'urgent'

export type PriorityLevel = Registered<'priorityLevel', DefaultPriorityLevel>

export const priorityLevels: readonly PriorityLevel[] = [
  'urgent',
  'high',
  'medium',
  'low',
  'none',
]

export const priorityAppearance = {
  high: { icon: CellSignalHighIcon, tone: 'warning', weight: 'fill' },
  low: { icon: CellSignalLowIcon, tone: 'neutral', weight: 'fill' },
  medium: { icon: CellSignalMediumIcon, tone: 'info', weight: 'fill' },
  none: { icon: MinusIcon, tone: 'neutral' },
  urgent: { icon: WarningCircleIcon, tone: 'danger', weight: 'fill' },
} as const satisfies Record<PriorityLevel, VocabularyAppearance>

export const priorityRank = {
  high: 3,
  low: 1,
  medium: 2,
  none: 0,
  urgent: 4,
} as const satisfies Record<PriorityLevel, number>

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

export type AttachmentType = 'audio' | 'doc' | 'link' | 'pdf'

export type ReferencePropertyKind = 'account' | 'product' | 'record'

export const propertyIcons = {
  date: CalendarDotsIcon,
  dateRange: CalendarIcon,
  email: EnvelopeSimpleIcon,
  empty: CircleDashedIcon,
  link: LinkIcon,
  location: MapPinIcon,
  meeting: UsersThreeIcon,
  person: UserIcon,
  personAdd: UserPlusIcon,
  phone: PhoneIcon,
  priority: CellSignalHighIcon,
  schedule: CalendarBlankIcon,
  status: RadioButtonIcon,
  tags: TagIcon,
  type: ShapesIcon,
  video: VideoCameraIcon,
} as const satisfies Record<string, VocabularyIcon>

export type PropertyIconKey = keyof typeof propertyIcons

export const referenceKindIcons = {
  account: BuildingsIcon,
  product: PackageIcon,
  record: CubeIcon,
} as const satisfies Record<ReferencePropertyKind, VocabularyIcon>

export const attachmentTypeAppearance = {
  audio: { icon: WaveformIcon, tone: 'warning' },
  doc: { icon: FileIcon, tone: 'info' },
  link: { icon: LinkIcon, tone: 'neutral' },
  pdf: { icon: FileTextIcon, tone: 'danger' },
} as const satisfies Record<AttachmentType, VocabularyAppearance>

export type PropertyLabelKey =
  | 'createdAt'
  | 'dueDate'
  | 'owner'
  | 'priority'
  | 'stage'
  | 'status'
  | 'tags'
  | 'type'

export type ViewSettingsLabelKey =
  | 'clearFilters'
  | 'columns'
  | 'display'
  | 'filters'
  | 'groupBy'
  | 'properties'
  | 'savePreference'
  | 'sortBy'

export interface VocabularyLabels {
  priority: Record<PriorityLevel, string>
  property: Record<PropertyLabelKey, string>
  status: Record<StatusCategory, string>
  viewSettings: Record<ViewSettingsLabelKey, string>
}

export const ptBRVocabularyLabels: VocabularyLabels = {
  priority: {
    high: 'Alta',
    low: 'Baixa',
    medium: 'Média',
    none: 'Sem prioridade',
    urgent: 'Urgente',
  },
  property: {
    createdAt: 'Criado em',
    dueDate: 'Prazo',
    owner: 'Responsável',
    priority: 'Prioridade',
    stage: 'Etapa',
    status: 'Status',
    tags: 'Tags',
    type: 'Tipo',
  },
  status: {
    backlog: 'Backlog',
    blocked: 'Bloqueado',
    canceled: 'Cancelado',
    done: 'Concluído',
    'in-progress': 'Em andamento',
    'in-review': 'Em revisão',
    todo: 'A fazer',
  },
  viewSettings: {
    clearFilters: 'Limpar filtros',
    columns: 'Colunas',
    display: 'Exibição',
    filters: 'Filtrado por',
    groupBy: 'Agrupamento',
    properties: 'Propriedades',
    savePreference: 'Salvar preferência',
    sortBy: 'Ordenação',
  },
}

export const enVocabularyLabels: VocabularyLabels = {
  priority: {
    high: 'High',
    low: 'Low',
    medium: 'Medium',
    none: 'No priority',
    urgent: 'Urgent',
  },
  property: {
    createdAt: 'Created',
    dueDate: 'Due date',
    owner: 'Owner',
    priority: 'Priority',
    stage: 'Stage',
    status: 'Status',
    tags: 'Tags',
    type: 'Type',
  },
  status: {
    backlog: 'Backlog',
    blocked: 'Blocked',
    canceled: 'Canceled',
    done: 'Done',
    'in-progress': 'In progress',
    'in-review': 'In review',
    todo: 'To do',
  },
  viewSettings: {
    clearFilters: 'Clear filters',
    columns: 'Columns',
    display: 'Display',
    filters: 'Filtered by',
    groupBy: 'Grouping',
    properties: 'Properties',
    savePreference: 'Save preference',
    sortBy: 'Sorting',
  },
}

export const statusLabels = ptBRVocabularyLabels.status

export const priorityLabels = ptBRVocabularyLabels.priority

export const propertyLabels = ptBRVocabularyLabels.property

export const viewSettingsLabels = ptBRVocabularyLabels.viewSettings

export interface VocabularyOption<TValue extends string = string>
  extends VocabularyAppearance {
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
