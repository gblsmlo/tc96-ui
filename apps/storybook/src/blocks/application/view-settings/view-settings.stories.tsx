import type { Meta, StoryObj } from '@storybook/react-vite'
import { ViewSettings1 as ViewSettings1Block } from '@tc96/blocks/application/view-settings/view-settings-1'
import { fn } from 'storybook/test'
import {
  noFilterValues,
  taskFilters,
  taskSortOptions,
  ViewSettingsToolbar,
  boardModes,
  taskFiltersWithIcons,
  taskSortOptionsWithIcons,
} from './fixtures/view-settings.tsx'
import { ViewSettings2 as ViewSettings2Block } from '@tc96/blocks/application/view-settings/view-settings-2'
import { ViewSettings3 as ViewSettings3Block } from '@tc96/blocks/application/view-settings/view-settings-3'
import { ViewSettings4 as ViewSettings4Block } from '@tc96/blocks/application/view-settings/view-settings-4'
import {
  CubeIcon,
  RowsIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  ViewSettings5 as ViewSettings5Block,
  type ViewSettings5Filter,
} from '@tc96/blocks/application/view-settings/view-settings-5'
import {
  type PriorityLevel,
  priorityAppearance,
  propertyIcons,
  type StatusCategory,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import { viewSettings1PtBr } from '../../../vocabulary/pt-br/blocks/application/view-settings/view-settings-1.ts'
import { viewSettings2PtBr } from '../../../vocabulary/pt-br/blocks/application/view-settings/view-settings-2.ts'
import { viewSettings3PtBr } from '../../../vocabulary/pt-br/blocks/application/view-settings/view-settings-3.ts'
import { viewSettings4PtBr } from '../../../vocabulary/pt-br/blocks/application/view-settings/view-settings-4.ts'
import { viewSettings5PtBr } from '../../../vocabulary/pt-br/blocks/application/view-settings/view-settings-5.ts'
import {
  priorityLabels,
  statusLabels,
} from '../../../vocabulary/pt-br/vocabulary.ts'

const meta = {
  component: ViewSettings1Block,
  decorators: [ViewSettingsToolbar],
  parameters: { layout: 'fullscreen' },
  subcomponents: {
    ViewSettings2: ViewSettings2Block,
    ViewSettings3: ViewSettings3Block,
    ViewSettings4: ViewSettings4Block,
    ViewSettings5: ViewSettings5Block,
  },
  title: 'Blocks/Application/View Settings',
} satisfies Meta<typeof ViewSettings1Block>

export default meta

export const ViewSettings1: StoryObj<typeof ViewSettings1Block> = {
  args: {
    ...viewSettings1PtBr,
    density: 'comfortable',
    filters: taskFilters,
    filterValues: noFilterValues,
    onClearFilters: fn(),
    onDensityChange: fn(),
    onFilterValuesChange: fn(),
    onReset: fn(),
    onSavePreference: fn(),
    onSortChange: fn(),
    resetDisabled: true,
    savePreferenceDisabled: true,
    sort: 'due',
    sortOptions: taskSortOptions,
  },
  name: 'ViewSettings1',
}

export const ViewSettings2: StoryObj<typeof ViewSettings2Block> = {
  args: {
    density: 'comfortable',
    filters: taskFilters,
    filterValues: noFilterValues,
    mode: 'kanban',
    modes: boardModes,
    onClearFilters: fn(),
    onDensityChange: fn(),
    onFilterValuesChange: fn(),
    onModeChange: fn(),
    onReset: fn(),
    onSavePreference: fn(),
    onSortChange: fn(),
    resetDisabled: true,
    savePreferenceDisabled: true,
    sort: 'due',
    sortOptions: taskSortOptions,
  },
  name: 'ViewSettings2',
  render: (args) => <ViewSettings2Block {...viewSettings2PtBr} {...args} />,
}

export const ViewSettings3: StoryObj<typeof ViewSettings3Block> = {
  args: {
    density: 'comfortable',
    filters: taskFilters,
    filterValues: noFilterValues,
    mode: 'kanban',
    modes: boardModes,
    onClearFilters: fn(),
    onDensityChange: fn(),
    onFilterValuesChange: fn(),
    onModeChange: fn(),
    onReset: fn(),
    onSavePreference: fn(),
    onSortChange: fn(),
    resetDisabled: true,
    savePreferenceDisabled: true,
    sort: 'due',
    sortOptions: taskSortOptions,
  },
  name: 'ViewSettings3',
  render: (args) => <ViewSettings3Block {...viewSettings3PtBr} {...args} />,
}

export const ViewSettings4: StoryObj<typeof ViewSettings4Block> = {
  args: {
    density: 'comfortable',
    filters: taskFiltersWithIcons,
    filterValues: noFilterValues,
    mode: 'kanban',
    modes: boardModes,
    onClearFilters: fn(),
    onDensityChange: fn(),
    onFilterValuesChange: fn(),
    onModeChange: fn(),
    onReset: fn(),
    onSavePreference: fn(),
    onSortChange: fn(),
    resetDisabled: true,
    savePreferenceDisabled: true,
    sort: 'due',
    sortOptions: taskSortOptionsWithIcons,
  },
  name: 'ViewSettings4',
  render: (args) => <ViewSettings4Block {...viewSettings4PtBr} {...args} />,
}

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

export const ViewSettings5: StoryObj<typeof ViewSettings5Block> = {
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
  name: 'ViewSettings5',
  render: (args) => <ViewSettings5Block {...viewSettings5PtBr} {...args} />,
}
