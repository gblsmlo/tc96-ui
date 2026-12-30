import { FunnelSimpleIcon } from '@phosphor-icons/react'
import {
  ViewSettings,
  ViewSettingsFilterSection,
  type ViewSettingsFilterValues,
  ViewSettingsMenu,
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
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  documentSettings,
  inToolbar,
  taskFilters,
  type TaskMode,
  taskModes,
  taskPeople,
  taskSettingsWithOptionIcons,
  viewSettingsControls,
} from './view-settings-fixtures.tsx'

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
      icon: <viewSettingsIcons.userCircle aria-hidden="true" />,
    })),
  },
] as const

const meta = preview.meta({
  args: { onSavePreference: fn(), schema: documentSettings },
  component: ViewSettingsMenu,
  decorators: [inToolbar],
  parameters: { controls: viewSettingsControls, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Patterns/ViewSettings/Layouts',
})

/** For layout names too long to sit beside their icons. */
export const StackedTabs = meta.story({
  parameters: { controls: { disable: true } },
  render: function Render() {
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
        onSavePreference={() => undefined}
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
  },
})

/** For options people recognize by their icon, such as a status or a priority. */
export const OptionIcons = meta.story({
  args: { schema: taskSettingsWithOptionIcons },
})

/** For a toolbar with room for one button per setting. */
export const SeparateMenus = meta.story({
  parameters: { controls: { disable: true } },
  render: function Render() {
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
            {
              icon: <viewSettingsIcons.calendar aria-hidden="true" />,
              label: 'Due date',
              value: 'due',
            },
            {
              icon: <viewSettingsIcons.recent aria-hidden="true" />,
              label: 'Last update',
              value: 'updated',
            },
          ]}
          section="Sort by"
          value={sort}
        />
        <ViewSettingsRadioMenu
          icon={viewSettingsIcons.group}
          label="Group"
          onValueChange={setGroupBy}
          options={[
            {
              icon: <viewSettingsIcons.list aria-hidden="true" />,
              label: 'None',
              value: 'none',
            },
            {
              icon: <propertyIcons.status aria-hidden="true" />,
              label: 'Status',
              value: 'status',
            },
            {
              icon: <propertyIcons.priority aria-hidden="true" />,
              label: 'Priority',
              value: 'priority',
            },
            {
              icon: <viewSettingsIcons.project aria-hidden="true" />,
              label: 'Project',
              value: 'project',
            },
          ]}
          section="Group by"
          value={groupBy}
        />
      </>
    )
  },
})
