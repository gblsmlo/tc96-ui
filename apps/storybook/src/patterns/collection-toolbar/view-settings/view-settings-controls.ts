import type { ArgTypes } from '@storybook/react-vite'

export interface ViewSettingsControls {
  savePreference: boolean
}

export const viewSettingsControlArgs: ViewSettingsControls = {
  savePreference: true,
}

export const viewSettingsControlArgTypes: Partial<
  ArgTypes<ViewSettingsControls>
> = {
  savePreference: {
    control: 'boolean',
    description:
      'Passes `onSavePreference`, which adds the save item to the footer; it stays disabled until a setting changes.',
  },
}
