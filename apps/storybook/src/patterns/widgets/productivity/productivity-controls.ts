import type { ArgTypes } from '@storybook/react-vite'

export const productivityWidgetNames = [
  'task-progress',
  'upcoming-event',
  'project-card',
  'agenda',
  'world-clock',
] as const

export type ProductivityWidgetName = (typeof productivityWidgetNames)[number]

export const productivityTones = ['default', 'inverted'] as const

export type ProductivityTone = (typeof productivityTones)[number]

export interface ProductivityControls {
  action: boolean
  empty: boolean
  live: boolean
  periods: boolean
  title: string
  tone: ProductivityTone
  widget: ProductivityWidgetName
}

export const productivityControlArgs: ProductivityControls = {
  action: true,
  empty: false,
  live: false,
  periods: true,
  title: '',
  tone: 'default',
  widget: 'task-progress',
}

export const productivityControlArgTypes: Partial<
  ArgTypes<ProductivityControls>
> = {
  action: {
    control: 'boolean',
  },
  empty: {
    control: 'boolean',
  },
  live: {
    control: 'boolean',
  },
  periods: {
    control: 'boolean',
  },
  title: {
    control: 'text',
  },
  tone: {
    control: 'inline-radio',
    options: productivityTones,
  },
  widget: {
    control: 'select',
    options: productivityWidgetNames,
  },
}
