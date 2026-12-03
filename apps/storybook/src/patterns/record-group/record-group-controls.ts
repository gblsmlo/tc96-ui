import type {
  RecordGroupActionsAlign,
  RecordGroupVariant,
} from '@tc96/ui/patterns'

export const recordGroupVariants: readonly RecordGroupVariant[] = [
  'plain',
  'card',
  'inset',
]

export const recordGroupActionsAligns: readonly RecordGroupActionsAlign[] = [
  'between',
  'start',
]

export const recordGroupChevrons = ['start', 'end'] as const

export interface RecordGroupControls {
  actions: boolean
  actionsAlign: RecordGroupActionsAlign
  chevron: (typeof recordGroupChevrons)[number]
  collapsible: boolean
  count: boolean
  defaultOpen: boolean
  empty: boolean
  error: boolean
  filter: boolean
  footer: boolean
  leading: boolean
  loading: boolean
  title: string
  variant: RecordGroupVariant
  viewAll: boolean
}

export const recordGroupControlArgs: RecordGroupControls = {
  actions: true,
  actionsAlign: 'between',
  chevron: 'start',
  collapsible: true,
  count: false,
  defaultOpen: true,
  empty: false,
  error: false,
  filter: false,
  footer: true,
  leading: true,
  loading: false,
  title: 'Details',
  variant: 'plain',
  viewAll: false,
}
