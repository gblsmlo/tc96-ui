import type { Meta, StoryObj } from '@storybook/react-vite'
import { ViewSettings3 } from '@tc96/ui/blocks/application/view-settings/view-settings-3'
import { fn } from 'storybook/test'
import {
  boardModes,
  noFilterValues,
  taskFilters,
  taskSortOptions,
  ViewSettingsToolbar,
} from '../fixtures/view-settings.tsx'

const meta = {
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
  component: ViewSettings3,
  decorators: [ViewSettingsToolbar],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/ViewSettings/ViewSettings3',
} satisfies Meta<typeof ViewSettings3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ViewSettings3',
}
