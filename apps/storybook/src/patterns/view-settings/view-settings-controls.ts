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
  savePreference: { control: 'boolean' },
}
