import {
  CalendarDotsIcon,
  GridFourIcon,
  RowsIcon,
  TableIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type { ViewSettingsMode, ViewSettingsOption } from '@tc96/patterns'
import {
  type PriorityLevel,
  priorityAppearance,
  type StatusCategory,
  statusAppearance,
  statusCategories,
} from '@tc96/primitives/lib/vocabulary'
import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import {
  priorityLabels,
  statusLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'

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
