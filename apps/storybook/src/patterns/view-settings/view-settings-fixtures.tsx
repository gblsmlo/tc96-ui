import { FunnelSimpleIcon } from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  CollectionToolbar,
  defineViewSettings,
  ViewSettings,
  type ViewSettingsFilter,
  ViewSettingsFilterSection,
  type ViewSettingsFilterValues,
  ViewSettingsMenuButton,
  ViewSettingsRadioMenu,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import {
  priorityAppearance,
  priorityLabels,
  propertyIcons,
  propertyLabels,
  statusAppearance,
  statusLabels,
  viewSettingsIcons,
} from '@tc96/primitives/lib/vocabulary'
import { MenuItem, MenuSeparator } from '@tc96/primitives/menu'
import { PropertyMetaIcon } from '@tc96/primitives/property-meta'
import { useState } from 'react'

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

export const viewSettingsArgs = {
  onSavePreference: () => undefined,
  schema: documentSettings,
}

export const inToolbar: Decorator = (Story) => (
  <CollectionToolbar aria-label="Documents" right={<Story />} />
)

export const toolbarParameters = { layout: 'padded' } as const

const taskStatuses = ['todo', 'in-progress', 'in-review', 'done'] as const
const taskPriorities = ['none', 'urgent', 'high', 'medium', 'low'] as const
const taskPeople = [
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

const taskModes = [
  { icon: viewSettingsIcons.kanban, label: 'Board', value: 'kanban' },
  { icon: viewSettingsIcons.list, label: 'List', value: 'list' },
  { icon: viewSettingsIcons.table, label: 'Table', value: 'table' },
] as const

type TaskMode = (typeof taskModes)[number]['value']

const taskFilters: readonly ViewSettingsFilter[] = [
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

type TaskDensity = 'comfortable' | 'compact'
type TaskSort = 'due' | 'updated'

interface TaskSettings {
  density: TaskDensity
  filterValues: ViewSettingsFilterValues
  mode: TaskMode
  sort: TaskSort
}

const defaultTaskSettings: TaskSettings = {
  density: 'comfortable',
  filterValues: {},
  mode: 'kanban',
  sort: 'due',
}

export function StackedTaskSettings({
  onSavePreference,
}: Readonly<{ onSavePreference: () => void }>) {
  const [settings, setSettings] = useState(defaultTaskSettings)
  const change = (next: Partial<TaskSettings>) =>
    setSettings((current) => ({ ...current, ...next }))
  const activeFilterCount = Object.values(settings.filterValues).filter(
    (selected) => selected.length > 0,
  ).length
  const unchanged =
    activeFilterCount === 0 &&
    settings.density === defaultTaskSettings.density &&
    settings.mode === defaultTaskSettings.mode &&
    settings.sort === defaultTaskSettings.sort

  return (
    <ViewSettings<TaskMode>
      activeFilterCount={activeFilterCount}
      mode={settings.mode}
      modeLayout="stacked"
      modes={taskModes}
      onClearFilters={() => change({ filterValues: {} })}
      onModeChange={(mode) => change({ mode })}
      onReset={() => setSettings(defaultTaskSettings)}
      onSavePreference={onSavePreference}
      resetDisabled={unchanged}
      savePreferenceDisabled={unchanged}
    >
      <ViewSettingsSection label="Display">
        <ViewSettingsSubmenu<TaskDensity>
          icon={viewSettingsIcons.density}
          label="Density"
          onValueChange={(density) => change({ density })}
          options={[
            { label: 'Comfortable', value: 'comfortable' },
            { label: 'Compact', value: 'compact' },
          ]}
          value={settings.density}
        />
        <ViewSettingsSubmenu<TaskSort>
          icon={viewSettingsIcons.sort}
          label="Sort by"
          onValueChange={(sort) => change({ sort })}
          options={[
            { label: 'Due date', value: 'due' },
            { label: 'Last update', value: 'updated' },
          ]}
          value={settings.sort}
        />
      </ViewSettingsSection>
      <MenuSeparator />
      <ViewSettingsFilterSection
        filters={taskFilters}
        filterValues={settings.filterValues}
        label="Filters"
        onFilterValuesChange={(filterValues) => change({ filterValues })}
      />
    </ViewSettings>
  )
}

const UserCircle = viewSettingsIcons.userCircle

const singleChoiceFilters = [
  {
    icon: propertyIcons.status,
    id: 'status',
    label: propertyLabels.status,
    options: (['todo', 'in-progress', 'done'] as const).map((value) => ({
      icon: <PropertyMetaIcon meta={statusAppearance[value]} />,
      label: statusLabels[value],
      value,
    })),
  },
  {
    icon: propertyIcons.priority,
    id: 'priority',
    label: propertyLabels.priority,
    options: (['urgent', 'high', 'medium', 'low'] as const).map((value) => ({
      icon: <PropertyMetaIcon meta={priorityAppearance[value]} />,
      label: priorityLabels[value],
      value,
    })),
  },
  {
    icon: propertyIcons.person,
    id: 'assignee',
    label: propertyLabels.owner,
    options: taskPeople.map((person) => ({
      ...person,
      icon: <UserCircle aria-hidden="true" />,
    })),
  },
] as const

const menuIcon = {
  calendar: <viewSettingsIcons.calendar aria-hidden="true" />,
  list: <viewSettingsIcons.list aria-hidden="true" />,
  priority: <propertyIcons.priority aria-hidden="true" />,
  project: <viewSettingsIcons.project aria-hidden="true" />,
  recent: <viewSettingsIcons.recent aria-hidden="true" />,
  status: <propertyIcons.status aria-hidden="true" />,
}

export function SeparateTaskMenus() {
  const [filters, setFilters] = useState<Readonly<Record<string, string>>>({})
  const [mode, setMode] = useState<TaskMode>('list')
  const [sort, setSort] = useState('due')
  const [groupBy, setGroupBy] = useState('status')
  const count = Object.keys(filters).length
  const currentMode = taskModes.find(({ value }) => value === mode)

  return (
    <>
      <ViewSettingsMenuButton
        icon={FunnelSimpleIcon}
        label={count > 0 ? `Filter, ${count} active` : 'Filter'}
        trailing={
          count > 0 ? <Badge aria-hidden="true">{count}</Badge> : undefined
        }
      >
        <ViewSettingsSection label="Filter by">
          {singleChoiceFilters.map(({ icon, id, label, options }) => (
            <ViewSettingsSubmenu<string>
              icon={icon}
              key={id}
              label={label}
              onValueChange={(value) =>
                setFilters((current) => ({ ...current, [id]: value }))
              }
              options={options}
              value={filters[id]}
            />
          ))}
        </ViewSettingsSection>
        <MenuSeparator />
        <MenuItem disabled={count === 0} onClick={() => setFilters({})}>
          Clear filters
        </MenuItem>
      </ViewSettingsMenuButton>
      <ViewSettingsRadioMenu<TaskMode>
        icon={currentMode?.icon ?? viewSettingsIcons.list}
        label="Layout"
        onValueChange={setMode}
        options={taskModes.map(({ icon: Icon, label, value }) => ({
          icon: <Icon aria-hidden="true" />,
          label,
          value,
        }))}
        section="Display as"
        value={mode}
      />
      <ViewSettingsRadioMenu
        icon={viewSettingsIcons.sort}
        label="Sort"
        onValueChange={setSort}
        options={[
          { icon: menuIcon.calendar, label: 'Due date', value: 'due' },
          { icon: menuIcon.recent, label: 'Last update', value: 'updated' },
        ]}
        section="Sort by"
        value={sort}
      />
      <ViewSettingsRadioMenu
        icon={viewSettingsIcons.group}
        label="Group"
        onValueChange={setGroupBy}
        options={[
          { icon: menuIcon.list, label: 'None', value: 'none' },
          { icon: menuIcon.status, label: 'Status', value: 'status' },
          { icon: menuIcon.priority, label: 'Priority', value: 'priority' },
          { icon: menuIcon.project, label: 'Project', value: 'project' },
        ]}
        section="Group by"
        value={groupBy}
      />
    </>
  )
}
