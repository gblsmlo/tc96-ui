import type { ArgTypes } from '@storybook/react-vite'

export type WidgetsTrendVariant = 'badge' | 'plain'

export interface WidgetsControls {
  amount: boolean
  change: number
  dimFraction: boolean
  expanded: boolean
  list: boolean
  periods: boolean
  title: string
  trend: boolean
  trendVariant: WidgetsTrendVariant
  value: number
  visibleCount: number
}

export const widgetsControlArgs: WidgetsControls = {
  amount: true,
  change: 0.124,
  dimFraction: false,
  expanded: false,
  list: true,
  periods: false,
  title: 'Monthly revenue',
  trend: true,
  trendVariant: 'badge',
  value: 48250.75,
  visibleCount: 5,
}

export const widgetsControlArgTypes: Partial<ArgTypes<WidgetsControls>> = {
  amount: {
    control: 'boolean',
  },
  change: {
    control: { step: 0.001, type: 'number' },
  },
  dimFraction: {
    control: 'boolean',
  },
  expanded: {
    control: 'boolean',
  },
  list: {
    control: 'boolean',
  },
  periods: {
    control: 'boolean',
  },
  title: {
    control: 'text',
  },
  trend: {
    control: 'boolean',
  },
  trendVariant: {
    control: 'inline-radio',
    options: ['badge', 'plain'],
  },
  value: {
    control: 'number',
  },
  visibleCount: {
    control: { max: 8, min: 1, type: 'number' },
  },
}
