import {
  ArrowBendUpLeftIcon,
  CalendarBlankIcon,
  CalendarDotsIcon,
  ClockCounterClockwiseIcon,
  FileTextIcon,
  GridFourIcon,
  HourglassIcon,
  MinusCircleIcon,
  type Icon as PhosphorIcon,
  RowsIcon,
  TableIcon,
  TagSimpleIcon,
  UserCircleIcon,
  UserIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import type {
  ViewSettingsFilter,
  ViewSettingsFilterValues,
} from '@tc96/blocks/application/view-settings/view-settings-1'
import { CollectionToolbar } from '@tc96/patterns'
import {
  priorityAppearance,
  propertyIcons,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import {
  type PropertyMeta,
  PropertyMetaIcon,
} from '@tc96/primitives/property-meta'
import {
  priorityLabels,
  propertyLabels,
  statusLabels,
} from '../../../../vocabulary/pt-br/vocabulary.ts'

const options = (...labels: string[]) =>
  labels.map((label) => ({ label, value: label }))

const statusFilterValues = ['todo', 'in-progress', 'in-review', 'done'] as const

const priorityFilterValues = [
  'none',
  'urgent',
  'high',
  'medium',
  'low',
] as const

export const taskFilters: readonly ViewSettingsFilter[] = [
  {
    allLabel: 'Todos',
    icon: propertyIcons.status,
    id: 'status',
    label: propertyLabels.status,
    options: options(...statusFilterValues.map((value) => statusLabels[value])),
  },
  {
    allLabel: 'Todos',
    icon: UserIcon,
    id: 'assignee',
    label: propertyLabels.owner,
    options: options('Sem responsável', 'Ana Souza', 'Bruno Lima'),
  },
  {
    allLabel: 'Todas',
    icon: propertyIcons.priority,
    id: 'priority',
    label: propertyLabels.priority,
    options: options(
      ...priorityFilterValues.map((value) => priorityLabels[value]),
    ),
  },
  {
    allLabel: 'Todas',
    icon: TagSimpleIcon,
    id: 'tags',
    label: propertyLabels.tags,
    options: options('Documento', 'Retorno', 'Prazo'),
  },
  {
    allLabel: 'Todos',
    icon: CalendarDotsIcon,
    id: 'date',
    label: propertyLabels.dueDate,
    options: options('Hoje', 'Esta semana', 'Atrasado', 'Sem prazo'),
  },
]

export const noFilterValues: ViewSettingsFilterValues = {}

export type TaskSort = 'due' | 'updated'

export const taskSortOptions = [
  { label: 'Prazo', value: 'due' },
  { label: 'Atualização', value: 'updated' },
] as const

export type BoardMode = 'datagrid' | 'kanban' | 'list'

export const boardModes = [
  { icon: GridFourIcon, label: 'Kanban', value: 'kanban' },
  { icon: RowsIcon, label: 'Lista', value: 'list' },
  { icon: TableIcon, label: 'Tabela', value: 'datagrid' },
] as const

export type SpreadsheetMode = 'datagrid' | 'kanban' | 'sheet'

export const spreadsheetModes = [
  { icon: TableIcon, label: 'Tabela', value: 'datagrid' },
  { icon: GridFourIcon, label: 'Kanban', value: 'kanban' },
  { icon: RowsIcon, label: 'Planilha', value: 'sheet' },
] as const

export type AgendaMode = BoardMode | 'agenda'

export const agendaModes = [
  ...boardModes,
  { icon: CalendarBlankIcon, label: 'Agenda', value: 'agenda' },
] as const

export const ViewSettingsToolbar: Decorator = (Story) => (
  <div className="flex justify-center p-6">
    <CollectionToolbar aria-label="Controles da coleção" right={<Story />} />
  </div>
)

const optionIcons: Readonly<Record<string, PhosphorIcon>> = {
  'Ana Souza': UserCircleIcon,
  Atrasado: WarningCircleIcon,
  'Bruno Lima': UserCircleIcon,
  Documento: FileTextIcon,
  'Esta semana': CalendarDotsIcon,
  Hoje: CalendarBlankIcon,
  Prazo: HourglassIcon,
  Retorno: ArrowBendUpLeftIcon,
  'Sem prazo': MinusCircleIcon,
  'Sem responsável': UserIcon,
}

const vocabularyIcons: Readonly<Record<string, PropertyMeta>> = {
  ...Object.fromEntries(
    statusFilterValues.map((value) => [
      statusLabels[value],
      statusAppearance[value],
    ]),
  ),
  ...Object.fromEntries(
    priorityFilterValues.map((value) => [
      priorityLabels[value],
      priorityAppearance[value],
    ]),
  ),
}

const withIcon = (label: string) => {
  const meta = vocabularyIcons[label]
  if (meta) return <PropertyMetaIcon meta={meta} />
  const Icon = optionIcons[label]
  return Icon ? <Icon aria-hidden="true" /> : undefined
}

export const taskFiltersWithIcons: readonly ViewSettingsFilter[] =
  taskFilters.map((filter) => ({
    ...filter,
    options: filter.options.map((option) => ({
      ...option,
      icon: withIcon(option.label),
    })),
  }))

export const taskSortOptionsWithIcons = [
  {
    icon: <CalendarDotsIcon aria-hidden="true" />,
    label: 'Prazo',
    value: 'due',
  },
  {
    icon: <ClockCounterClockwiseIcon aria-hidden="true" />,
    label: 'Atualização',
    value: 'updated',
  },
] as const
