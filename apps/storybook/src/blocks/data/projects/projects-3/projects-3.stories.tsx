import type { Meta, StoryObj } from '@storybook/react-vite'
import { Projects3 } from '@tc96/ui/blocks/data/projects/projects-3'
import { fn } from 'storybook/test'
import {
  assignees,
  pageSize,
  savedViews,
  tags,
  tasks,
  types,
} from '../fixtures/projects-3.ts'

const active = tasks.filter((task) => !task.archived)

const meta = {
  args: {
    assignees,
    expanded: {},
    labels: { create: 'Nova tarefa', title: 'Tarefas' },
    mode: 'table',
    onAssigneeChange: fn(),
    onAssigneeFilterChange: fn(),
    onBulkArchive: fn(),
    onBulkAssigneeChange: fn(),
    onBulkPriorityChange: fn(),
    onBulkStatusChange: fn(),
    onBulkTypeChange: fn(),
    onCollapsedGroupIdsChange: fn(),
    onCreate: fn(),
    onDueChange: fn(),
    onExpandedChange: fn(),
    onGroupByChange: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onPageChange: fn(),
    onPriorityChange: fn(),
    onRetry: fn(),
    onSavedViewChange: fn(),
    onSavedViewCreate: fn(),
    onSavePreference: fn(),
    onSearchChange: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onStartChange: fn(),
    onStatusChange: fn(),
    onStatusFilterChange: fn(),
    onTagFilterChange: fn(),
    onTagsChange: fn(),
    onTypeChange: fn(),
    page: 1,
    pageCount: Math.ceil(active.length / pageSize),
    pageSize,
    savedViews,
    selectedIds: [],
    tags,
    tasks: active.slice(0, pageSize),
    total: active.length,
    types,
  },
  component: Projects3,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Projects/Projects3',
} satisfies Meta<typeof Projects3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Projects3',
}
