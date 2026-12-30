import type { Decorator } from '@storybook/react-vite'
import {
  CollectionToolbar,
  defineViewSettings,
  type ViewSettingsFilter,
  type ViewSettingsMenuProps,
} from '@tc96/patterns'
import {
  priorityLabels,
  propertyIcons,
  propertyLabels,
  statusLabels,
  viewSettingsIcons,
} from '@tc96/primitives/lib/vocabulary'

const layoutDefaults = {
  density: 'comfortable',
  fields: ['owner', 'signed'],
  groupBy: 'none',
  owner: null,
  tags: [],
} as const

export const documentSettings = defineViewSettings({
  defaults: {
    layouts: {
      kanban: layoutDefaults,
      list: layoutDefaults,
      table: layoutDefaults,
    },
    mode: 'table',
  },
  fields: {
    fields: [
      { icon: 'assignee', id: 'owner', label: 'Owner', typeLabel: 'Person' },
      { icon: 'dueDate', id: 'signed', label: 'Signed on', typeLabel: 'Date' },
      { icon: 'tags', id: 'folder', label: 'Folder', typeLabel: 'Text' },
    ],
    id: 'fields',
    label: 'Fields',
  },
  layouts: [{ defaults: { groupBy: 'folder' }, layout: 'kanban' }],
  modes: [
    { icon: 'table', label: 'Table', value: 'table' },
    { icon: 'list', label: 'List', value: 'list' },
    { icon: 'kanban', label: 'Board', value: 'kanban' },
  ],
  sections: [
    {
      id: 'filters',
      items: [
        {
          allLabel: 'Anyone',
          countsAsFilter: true,
          icon: 'assignee',
          id: 'owner',
          kind: 'single',
          label: 'Owner',
          options: [
            { label: 'Marina Costa', value: 'marina' },
            { label: 'Rafael Nunes', value: 'rafael' },
          ],
        },
        {
          allLabel: 'Any tag',
          countsAsFilter: true,
          icon: 'tags',
          id: 'tags',
          kind: 'multi',
          label: 'Tags',
          options: [
            { label: 'Lease', value: 'lease' },
            { label: 'Supplier', value: 'supplier' },
          ],
        },
      ],
      label: 'Filters',
    },
    {
      id: 'organize',
      items: [
        {
          icon: 'density',
          id: 'density',
          kind: 'single',
          label: 'Density',
          options: [
            { label: 'Comfortable', value: 'comfortable' },
            { label: 'Compact', value: 'compact' },
          ],
        },
        {
          icon: 'group',
          id: 'groupBy',
          kind: 'single',
          label: 'Group by',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Folder', value: 'folder' },
          ],
        },
      ],
      label: 'Organize',
    },
  ],
  version: 1,
})

export const viewSettingsControls = {
  include: [
    'modifiedOutside',
    'savePreferenceDisabled',
  ] satisfies (keyof ViewSettingsMenuProps<typeof documentSettings>)[],
}

export const inToolbar: Decorator = (Story) => (
  <CollectionToolbar aria-label="Documents" right={<Story />} />
)

const taskStatuses = ['todo', 'in-progress', 'in-review', 'done'] as const
const taskPriorities = ['none', 'urgent', 'high', 'medium', 'low'] as const
export const taskPeople = [
  { label: 'Ana Souza', value: 'ana' },
  { label: 'Bruno Lima', value: 'bruno' },
] as const

const taskLayoutDefaults = {
  assignee: [],
  density: 'comfortable',
  due: [],
  priority: [],
  sort: 'due',
  status: [],
  tags: [],
} as const

export const taskSettingsWithOptionIcons = defineViewSettings({
  defaults: {
    layouts: {
      kanban: taskLayoutDefaults,
      list: taskLayoutDefaults,
      table: taskLayoutDefaults,
    },
    mode: 'kanban',
  },
  modes: [
    { icon: 'kanban', label: 'Board', value: 'kanban' },
    { icon: 'list', label: 'List', value: 'list' },
    { icon: 'table', label: 'Table', value: 'table' },
  ],
  sections: [
    {
      id: 'display',
      items: [
        {
          icon: 'density',
          id: 'density',
          kind: 'single',
          label: 'Density',
          options: [
            { icon: 'density', label: 'Comfortable', value: 'comfortable' },
            { icon: 'list', label: 'Compact', value: 'compact' },
          ],
        },
        {
          icon: 'sort',
          id: 'sort',
          kind: 'single',
          label: 'Sort by',
          options: [
            { icon: 'calendar', label: 'Due date', value: 'due' },
            { icon: 'recent', label: 'Last update', value: 'updated' },
          ],
        },
      ],
      label: 'Display',
    },
    {
      id: 'filters',
      items: [
        {
          allLabel: 'Any status',
          countsAsFilter: true,
          icon: 'status',
          id: 'status',
          kind: 'multi',
          label: propertyLabels.status,
          options: taskStatuses.map((value) => ({
            appearance: { kind: 'status', value } as const,
            label: statusLabels[value],
            value,
          })),
        },
        {
          allLabel: 'Anyone',
          countsAsFilter: true,
          icon: 'user',
          id: 'assignee',
          kind: 'multi',
          label: propertyLabels.owner,
          options: [
            { icon: 'user', label: 'Unassigned', value: 'none' },
            { icon: 'userCircle', label: 'Ana Souza', value: 'ana' },
            { icon: 'userCircle', label: 'Bruno Lima', value: 'bruno' },
          ],
        },
        {
          allLabel: 'Any priority',
          countsAsFilter: true,
          icon: 'priority',
          id: 'priority',
          kind: 'multi',
          label: propertyLabels.priority,
          options: taskPriorities.map((value) => ({
            appearance: { kind: 'priority', value } as const,
            label: priorityLabels[value],
            value,
          })),
        },
        {
          allLabel: 'Any tag',
          countsAsFilter: true,
          icon: 'tags',
          id: 'tags',
          kind: 'multi',
          label: propertyLabels.tags,
          options: [
            { icon: 'text', label: 'Document', value: 'document' },
            { icon: 'recent', label: 'Follow-up', value: 'follow-up' },
            { icon: 'due', label: 'Deadline', value: 'deadline' },
          ],
        },
        {
          allLabel: 'Any date',
          countsAsFilter: true,
          icon: 'date',
          id: 'due',
          kind: 'multi',
          label: propertyLabels.dueDate,
          options: [
            { icon: 'schedule', label: 'Today', value: 'today' },
            { icon: 'date', label: 'This week', value: 'week' },
            { icon: 'due', label: 'Overdue', value: 'overdue' },
            { icon: 'empty', label: 'No due date', value: 'none' },
          ],
        },
      ],
      label: 'Filters',
    },
  ],
  version: 1,
})

export const taskModes = [
  { icon: viewSettingsIcons.kanban, label: 'Board', value: 'kanban' },
  { icon: viewSettingsIcons.list, label: 'List', value: 'list' },
  { icon: viewSettingsIcons.table, label: 'Table', value: 'table' },
] as const

export type TaskMode = (typeof taskModes)[number]['value']

export const taskFilters: readonly ViewSettingsFilter[] = [
  {
    allLabel: 'Any status',
    icon: propertyIcons.status,
    id: 'status',
    label: propertyLabels.status,
    options: taskStatuses.map((value) => ({
      label: statusLabels[value],
      value,
    })),
  },
  {
    allLabel: 'Anyone',
    icon: propertyIcons.person,
    id: 'assignee',
    label: propertyLabels.owner,
    options: [{ label: 'Unassigned', value: 'none' }, ...taskPeople],
  },
  {
    allLabel: 'Any priority',
    icon: propertyIcons.priority,
    id: 'priority',
    label: propertyLabels.priority,
    options: taskPriorities.map((value) => ({
      label: priorityLabels[value],
      value,
    })),
  },
  {
    allLabel: 'Any tag',
    icon: propertyIcons.tags,
    id: 'tags',
    label: propertyLabels.tags,
    options: [
      { label: 'Document', value: 'document' },
      { label: 'Follow-up', value: 'follow-up' },
      { label: 'Deadline', value: 'deadline' },
    ],
  },
  {
    allLabel: 'Any date',
    icon: propertyIcons.date,
    id: 'due',
    label: propertyLabels.dueDate,
    options: [
      { label: 'Today', value: 'today' },
      { label: 'This week', value: 'week' },
      { label: 'Overdue', value: 'overdue' },
      { label: 'No due date', value: 'none' },
    ],
  },
]
