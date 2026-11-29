import type { ArgTypes } from '@storybook/react-vite'
import { viewSettingsLabels } from '@tc96/ui/lib/vocabulary'

export interface ViewSettingsControls {
  clear: boolean
  clearLabel: string
  label: string
  reset: boolean
  resetLabel: string
  savePreference: boolean
  savePreferenceLabel: string
}

export const viewSettingsControlArgs: ViewSettingsControls = {
  clear: true,
  clearLabel: viewSettingsLabels.clearFilters,
  label: viewSettingsLabels.display,
  reset: true,
  resetLabel: 'Redefinir',
  savePreference: true,
  savePreferenceLabel: viewSettingsLabels.savePreference,
}

export const viewSettingsControlArgTypes: Partial<
  ArgTypes<ViewSettingsControls>
> = {
  clear: {
    control: 'boolean',
    description:
      'Passes `onClearFilters`, which adds the clear item to the footer; it stays disabled until a filter is checked.',
  },
  clearLabel: {
    control: 'text',
    description: 'The `clearLabel` of `ViewSettings`.',
    if: { arg: 'clear' },
  },
  label: {
    control: 'text',
    description:
      'The `label` of `ViewSettings`, the trigger text; the active filter count follows it.',
  },
  reset: {
    control: 'boolean',
    description:
      'Passes `onReset`, which adds the reset item to the footer between clear and save; it stays disabled until a setting changes and keeps the menu open.',
  },
  resetLabel: {
    control: 'text',
    description: 'The `resetLabel` of `ViewSettings`.',
    if: { arg: 'reset' },
  },
  savePreference: {
    control: 'boolean',
    description:
      'Passes `onSavePreference`, which adds the save item to the footer; it stays disabled until a setting changes.',
  },
  savePreferenceLabel: {
    control: 'text',
    description: 'The `savePreferenceLabel` of `ViewSettings`.',
    if: { arg: 'savePreference' },
  },
}
