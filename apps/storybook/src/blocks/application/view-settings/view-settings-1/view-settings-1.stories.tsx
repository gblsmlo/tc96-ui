import type { Meta, StoryObj } from '@storybook/react-vite'
import { ViewSettings1 } from '@tc96/ui/blocks/application/view-settings/view-settings-1'
import { fn } from 'storybook/test'
import {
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
  component: ViewSettings1,
  decorators: [ViewSettingsToolbar],
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/ViewSettings/ViewSettings1',
} satisfies Meta<typeof ViewSettings1>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'ViewSettings1',
}
