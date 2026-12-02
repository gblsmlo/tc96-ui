import type { ArgTypes } from '@storybook/react-vite'
import type { WidgetTone } from '@tc96/ui/patterns'

export const financeWidgetNames = [
  'market-share',
  'balance',
  'budget',
  'cash-flow',
  'transactions',
  'invoice-status',
  'risk-score',
  'asset-stat',
] as const

export type FinanceWidgetName = (typeof financeWidgetNames)[number]

export const financeTones = ['default', 'inverted'] as const

export type FinanceTone = (typeof financeTones)[number]

export const riskTones: readonly WidgetTone[] = [
  'success',
  'warning',
  'destructive',
  'info',
]

export interface FinanceControls {
  action: boolean
  empty: boolean
  periods: boolean
  riskTone: WidgetTone
  title: string
  tone: FinanceTone
  visibleCount: number
  widget: FinanceWidgetName
}

export const financeControlArgs: FinanceControls = {
  action: true,
  empty: false,
  periods: true,
  riskTone: 'success',
  title: '',
  tone: 'default',
  visibleCount: 5,
  widget: 'market-share',
}

export const financeControlArgTypes: Partial<ArgTypes<FinanceControls>> = {
  action: {
    control: 'boolean',
  },
  empty: {
    control: 'boolean',
  },
  periods: {
    control: 'boolean',
  },
  riskTone: {
    control: 'inline-radio',
    options: riskTones,
  },
  title: {
    control: 'text',
  },
  tone: {
    control: 'inline-radio',
    options: financeTones,
  },
  visibleCount: {
    control: { max: 10, min: 1, type: 'number' },
  },
  widget: {
    control: 'select',
    options: financeWidgetNames,
  },
}
