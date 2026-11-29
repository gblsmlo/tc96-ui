import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import {
  CalendarBlankIcon,
  CalendarDotsIcon,
  GridFourIcon,
  HashIcon,
  RowsIcon,
  TableIcon,
  TagSimpleIcon,
  TextTIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  type PriorityLevel,
  priorityAppearance,
  priorityLabels,
  propertyIcons,
  propertyLabels,
  type StatusCategory,
  statusAppearance,
  statusCategories,
  statusLabels,
} from '@tc96/ui/lib/vocabulary'
import type { ViewSettingsMode, ViewSettingsOption } from '@tc96/ui/patterns'
import { PropertyMetaIcon } from '@tc96/ui/property-meta'

export type FilterKey = 'assignee' | 'date' | 'priority' | 'status' | 'tags'

export type Filters = Record<FilterKey, readonly string[]>

export const noFilters: Filters = {
  assignee: [],
  date: [],
  priority: [],
  status: [],
  tags: [],
}

export const filterDefinitions = [
  {
    icon: propertyIcons.status,
    allLabel: 'Todos',
    id: 'status',
    label: 'Status',
    options: ['A fazer', 'Em andamento', 'Em revisão', 'Concluído'],
  },
  {
    icon: UserIcon,
    allLabel: 'Todos',
    id: 'assignee',
    label: 'Responsável',
    options: ['Sem responsável', 'Ana Souza', 'Bruno Lima'],
  },
  {
    icon: propertyIcons.priority,
    allLabel: 'Todas',
    id: 'priority',
    label: 'Prioridade',
    options: ['Sem prioridade', 'Urgente', 'Alta', 'Média', 'Baixa'],
  },
  {
    icon: TagSimpleIcon,
    allLabel: 'Todas',
    id: 'tags',
    label: 'Tags',
    options: ['Documento', 'Retorno', 'Prazo'],
  },
  {
    icon: CalendarDotsIcon,
    allLabel: 'Todos',
    id: 'date',
    label: 'Prazo',
    options: ['Hoje', 'Esta semana', 'Atrasado', 'Sem prazo'],
  },
] as const

export type ViewLayout = 'datagrid' | 'kanban' | 'list'

export const viewModes: readonly ViewSettingsMode<ViewLayout>[] = [
  { icon: GridFourIcon, label: 'Kanban', value: 'kanban' },
  { icon: RowsIcon, label: 'Lista', value: 'list' },
  { icon: TableIcon, label: 'Tabela', value: 'datagrid' },
]

export type SpreadsheetLayout = 'datagrid' | 'datatable' | 'kanban'

export const spreadsheetModes: readonly ViewSettingsMode<SpreadsheetLayout>[] =
  [
    { icon: TableIcon, label: 'Tabela', value: 'datatable' },
    { icon: GridFourIcon, label: 'Kanban', value: 'kanban' },
    { icon: TableIcon, label: 'Planilha', value: 'datagrid' },
  ]

export type AgendaLayout = 'calendar' | 'datagrid' | 'kanban' | 'list'

export const agendaModes: readonly ViewSettingsMode<AgendaLayout>[] = [
  { icon: GridFourIcon, label: 'Kanban', value: 'kanban' },
  { icon: RowsIcon, label: 'Lista', value: 'list' },
  { icon: TableIcon, label: 'Tabela', value: 'datagrid' },
  { icon: CalendarDotsIcon, label: 'Agenda', value: 'calendar' },
]

export type FieldType = 'date' | 'number' | 'person' | 'select' | 'text'

export const fieldTypes: readonly {
  icon: PhosphorIcon
  label: string
  value: FieldType
}[] = [
  { icon: TextTIcon, label: 'Texto', value: 'text' },
  { icon: propertyIcons.status, label: 'Seleção', value: 'select' },
  { icon: UserIcon, label: 'Pessoa', value: 'person' },
  { icon: CalendarDotsIcon, label: 'Data', value: 'date' },
  { icon: HashIcon, label: 'Número', value: 'number' },
]

export interface CollectionField {
  id: string
  label: string
  type: FieldType
  visible: boolean
}

export const taskFields: readonly CollectionField[] = [
  { id: 'title', label: 'Título', type: 'text', visible: true },
  { id: 'status', label: propertyLabels.status, type: 'select', visible: true },
  {
    id: 'assignee',
    label: propertyLabels.owner,
    type: 'person',
    visible: true,
  },
  { id: 'due', label: propertyLabels.dueDate, type: 'date', visible: true },
  {
    id: 'priority',
    label: propertyLabels.priority,
    type: 'select',
    visible: false,
  },
  { id: 'estimate', label: 'Estimativa', type: 'number', visible: false },
  {
    id: 'created',
    label: propertyLabels.createdAt,
    type: 'date',
    visible: false,
  },
  { id: 'description', label: 'Descrição', type: 'text', visible: false },
]

export type TaskStatus = Exclude<StatusCategory, 'canceled'>

export const statusOptions: readonly ViewSettingsOption<TaskStatus>[] =
  statusCategories
    .filter((value): value is TaskStatus => value !== 'canceled')
    .map((value) => ({
      icon: <PropertyMetaIcon meta={statusAppearance[value]} />,
      label: statusLabels[value],
      value,
    }))

export type TaskPriority = PriorityLevel

export const priorityOptions: readonly ViewSettingsOption<TaskPriority>[] = (
  [
    'none',
    'urgent',
    'high',
    'medium',
    'low',
  ] as const satisfies readonly TaskPriority[]
).map((value) => ({
  icon: <PropertyMetaIcon meta={priorityAppearance[value]} />,
  label: priorityLabels[value],
  value,
}))

export type TaskAssignee = 'ana' | 'bruno' | 'unassigned'

export const assigneeOptions: readonly ViewSettingsOption<TaskAssignee>[] = [
  {
    icon: <UserIcon aria-hidden="true" />,
    label: 'Sem responsável',
    value: 'unassigned',
  },
  {
    icon: <UserCircleIcon aria-hidden="true" />,
    label: 'Ana Souza',
    value: 'ana',
  },
  {
    icon: <UserCircleIcon aria-hidden="true" />,
    label: 'Bruno Lima',
    value: 'bruno',
  },
]

export type DateRange = 'next-week' | 'overdue' | 'this-week' | 'today'

export const dateRangeOptions: readonly ViewSettingsOption<DateRange>[] = [
  { label: 'Hoje', value: 'today' },
  { label: 'Esta semana', value: 'this-week' },
  { label: 'Próxima semana', value: 'next-week' },
  { label: 'Atrasado', value: 'overdue' },
]

export const startDateIcon = CalendarBlankIcon
