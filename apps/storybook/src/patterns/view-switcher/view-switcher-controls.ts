import type { ArgTypes } from '@storybook/react-vite'
import {
  type SwitcherVariantName,
  switcherVariantNames,
} from './view-switcher-variants.ts'

export interface ViewSwitcherControls {
  counts: boolean
  create: boolean
  icon: boolean
  loading: boolean
  options: boolean
  search: boolean
  variant: SwitcherVariantName
}

export const viewSwitcherControlArgs: ViewSwitcherControls = {
  counts: false,
  create: false,
  icon: true,
  loading: false,
  options: false,
  search: false,
  variant: 'default',
}

export const viewSwitcherControlArgTypes: Partial<
  ArgTypes<ViewSwitcherControls>
> = {
  counts: { control: 'boolean' },
  create: { control: 'boolean' },
  icon: { control: 'boolean' },
  loading: { control: 'boolean' },
  options: { control: 'boolean' },
  search: { control: 'boolean' },
  variant: { control: 'select', options: switcherVariantNames },
}
