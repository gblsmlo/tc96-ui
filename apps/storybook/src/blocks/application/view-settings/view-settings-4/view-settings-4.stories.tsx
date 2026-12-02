import type { Meta, StoryObj } from '@storybook/react-vite'
import { ViewSettings4 } from '@tc96/ui/blocks/application/view-settings/view-settings-4'
import { fn } from 'storybook/test'
import {
  boardModes,
  noFilterValues,
  taskFiltersWithIcons,
  taskSortOptionsWithIcons,
  ViewSettingsToolbar,
} from '../fixtures/view-settings.tsx'

const meta = {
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
  component: ViewSettings4,
  decorators: [ViewSettingsToolbar],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/ViewSettings/ViewSettings4',
} satisfies Meta<typeof ViewSettings4>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ViewSettings4',
}
