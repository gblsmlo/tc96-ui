import type { ArgTypes } from '@storybook/react-vite'

export const statsFormatNames = [
  'currency',
  'wholeCurrency',
  'decimal',
  'percent',
] as const

export type StatsFormatName = (typeof statsFormatNames)[number]

export interface StatsControls {
  change: number
  changeLabel: string
  compact: boolean
  format: StatsFormatName
  icon: boolean
  label: string
  size: 'default' | 'sm'
  sparkline: boolean
  tone: 'default' | 'inverted'
  trend: boolean
  value: number
}

export const statsControlArgs: StatsControls = {
  change: 0.201,
  changeLabel: 'from last month',
  compact: false,
  format: 'currency',
  icon: false,
  label: 'Total revenue',
  size: 'default',
  sparkline: false,
  tone: 'default',
  trend: true,
  value: 45231.89,
}

export const statsControlArgTypes: Partial<ArgTypes<StatsControls>> = {
  change: {
    control: { step: 0.001, type: 'number' },
  },
  changeLabel: {
    control: 'text',
  },
  compact: {
    control: 'boolean',
  },
  format: {
    control: 'select',
    options: statsFormatNames,
  },
  icon: {
    control: 'boolean',
  },
  label: {
    control: 'text',
  },
  size: {
    control: 'inline-radio',
    options: ['default', 'sm'],
  },
  sparkline: {
    control: 'boolean',
  },
  tone: {
    control: 'inline-radio',
    options: ['default', 'inverted'],
  },
  trend: {
    control: 'boolean',
  },
  value: {
    control: 'number',
  },
}
