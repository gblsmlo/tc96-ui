import type { ArgTypes } from '@storybook/react-vite'
import type { StateGuardState } from '@tc96/ui/patterns'
import {
  type StateIconMode,
  stateIconModes,
  stateNames,
} from './state-variants.ts'

export interface StateControls {
  actionLabel: string
  actions: boolean
  content: string
  description: string
  icon: StateIconMode
  state: StateGuardState
  title: string
}

export const stateControlArgs: StateControls = {
  actionLabel: 'Try again',
  actions: false,
  content: 'Confidential record',
  description: 'The consumer writes this text for every state.',
  icon: 'default',
  state: 'empty',
  title: 'Nothing to show here',
}

export const stateControlArgTypes: Partial<ArgTypes<StateControls>> = {
  actionLabel: {
    control: 'text',
  },
  actions: {
    control: 'boolean',
  },
  content: {
    control: 'text',
  },
  description: {
    control: 'text',
  },
  icon: {
    control: 'select',
    options: stateIconModes,
  },
  state: {
    control: 'select',
    options: stateNames,
  },
  title: {
    control: 'text',
  },
}
