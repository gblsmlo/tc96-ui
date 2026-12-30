import type { WidgetAction } from '@tc96/patterns'

export const salesRanges = [
  { label: '7d', value: '7d' },
  { label: '30d', value: '30d' },
  { label: '90d', value: '90d' },
]

export const salesActions = [
  { id: 'export', label: 'Export' },
  { id: 'hide', label: 'Hide' },
] satisfies WidgetAction[]

export const salesStats = [
  { id: 'open', label: 'Open', value: '312' },
  { id: 'won', label: 'Won', value: '946' },
  { id: 'lost', label: 'Lost', value: '26' },
]
