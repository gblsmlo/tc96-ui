import type { ArgTypes } from '@storybook/react-vite'

export const settingsControlNames = [
  'none',
  'text',
  'switch',
  'select',
  'input',
  'menu',
] as const

export type SettingsControlName = (typeof settingsControlNames)[number]

export interface SettingsControls {
  action: boolean
  control: SettingsControlName
  description: string
  group: boolean
  groupActions: boolean
  groupOpen: boolean
  icon: boolean
  rowDescription: string
  rowTitle: string
  title: string
}

export const settingsControlArgs: SettingsControls = {
  action: true,
  control: 'switch',
  description: 'Choose what reaches you and how.',
  group: true,
  groupActions: false,
  groupOpen: true,
  icon: true,
  rowDescription: "Sends a summary of the day's activity",
  rowTitle: 'Email notifications',
  title: 'Notifications',
}

export const settingsControlArgTypes: Partial<ArgTypes<SettingsControls>> = {
  action: {
    control: 'boolean',
  },
  control: {
    control: 'select',
    options: settingsControlNames,
  },
  description: {
    control: 'text',
  },
  group: {
    control: 'boolean',
  },
  groupActions: {
    control: 'boolean',
  },
  groupOpen: {
    control: 'boolean',
  },
  icon: {
    control: 'boolean',
  },
  rowDescription: {
    control: 'text',
  },
  rowTitle: {
    control: 'text',
  },
  title: {
    control: 'text',
  },
}
