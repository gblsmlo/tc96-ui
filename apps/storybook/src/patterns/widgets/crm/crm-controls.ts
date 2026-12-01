import type { ArgTypes } from '@storybook/react-vite'

export const crmWidgetNames = [
  'deals',
  'pipeline',
  'activity-feed',
  'contact',
] as const

export type CrmWidgetName = (typeof crmWidgetNames)[number]

export interface CrmControls {
  action: boolean
  empty: boolean
  title: string
  visibleCount: number
  widget: CrmWidgetName
}

export const crmControlArgs: CrmControls = {
  action: true,
  empty: false,
  title: '',
  visibleCount: 5,
  widget: 'deals',
}

export const crmControlArgTypes: Partial<ArgTypes<CrmControls>> = {
  action: {
    control: 'boolean',
  },
  empty: {
    control: 'boolean',
  },
  title: {
    control: 'text',
  },
  visibleCount: {
    control: { max: 8, min: 1, type: 'number' },
  },
  widget: {
    control: 'select',
    options: crmWidgetNames,
  },
}
