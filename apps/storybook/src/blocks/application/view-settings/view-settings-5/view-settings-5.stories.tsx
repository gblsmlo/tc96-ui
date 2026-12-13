import {
  CubeIcon,
  RowsIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ViewSettings5,
  type ViewSettings5Filter,
} from '@tc96/blocks/application/view-settings/view-settings-5'
import {
  type PriorityLevel,
  priorityAppearance,
  priorityLabels,
  propertyIcons,
  type StatusCategory,
  statusAppearance,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'
import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import { fn } from 'storybook/test'
import {
  boardModes,
  taskSortOptionsWithIcons,
  ViewSettingsToolbar,
} from '../fixtures/view-settings.tsx'

const statuses: readonly [StatusCategory, string][] = [
  ['todo', statusLabels.todo],
  ['in-progress', statusLabels['in-progress']],
  ['done', statusLabels.done],
]

const priorities: readonly [PriorityLevel, string][] = [
  ['urgent', priorityLabels.urgent],
  ['high', priorityLabels.high],
  ['medium', priorityLabels.medium],
  ['low', priorityLabels.low],
]

const filters: readonly ViewSettings5Filter[] = [
  {
    icon: propertyIcons.status,
    id: 'status',
    label: 'Status',
    options: statuses.map(([value, label]) => ({
      icon: (
        <PropertyMetaIcon className="size-4" meta={statusAppearance[value]} />
      ),
      label,
      value,
    })),
  },
  {
    icon: propertyIcons.priority,
    id: 'priority',
    label: 'Prioridade',
    options: priorities.map(([value, label]) => ({
      icon: (
        <PropertyMetaIcon className="size-4" meta={priorityAppearance[value]} />
      ),
      label,
      value,
    })),
  },
  {
    icon: UserIcon,
    id: 'assignee',
    label: 'Responsável',
    options: ['Ana Souza', 'Bruno Lima'].map((label) => ({
      icon: <UserCircleIcon aria-hidden="true" />,
      label,
      value: label,
    })),
  },
]

const groupOptions = [
  { icon: <RowsIcon aria-hidden="true" />, label: 'Nenhum', value: 'none' },
  {
    icon: <propertyIcons.status aria-hidden="true" />,
    label: 'Status',
    value: 'status',
  },
  {
    icon: <propertyIcons.priority aria-hidden="true" />,
    label: 'Prioridade',
    value: 'priority',
  },
  { icon: <CubeIcon aria-hidden="true" />, label: 'Projeto', value: 'project' },
] as const

const meta = {
  args: {
    filters,
    filterValues: {},
    groupBy: 'status',
    groupOptions,
    mode: 'list',
    modes: boardModes,
    onClearFilters: fn(),
    onFilterValuesChange: fn(),
    onGroupByChange: fn(),
    onModeChange: fn(),
    onSortChange: fn(),
    sort: 'due',
    sortOptions: taskSortOptionsWithIcons,
  },
  component: ViewSettings5,
  decorators: [ViewSettingsToolbar],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/ViewSettings/ViewSettings5',
} satisfies Meta<typeof ViewSettings5>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ViewSettings5',
}
