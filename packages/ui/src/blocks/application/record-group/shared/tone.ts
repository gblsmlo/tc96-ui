import {
  domainStateAppearance,
  type PropertyTone,
  statusAppearance,
} from '@tc96/ui/lib/vocabulary'

export type RecordGroupTone =
  | 'danger'
  | 'info'
  | 'neutral'
  | 'success'
  | 'warning'

const toneColors: Record<RecordGroupTone, string | undefined> = {
  danger: 'var(--destructive-foreground)',
  info: 'var(--info-foreground)',
  neutral: undefined,
  success: 'var(--success-foreground)',
  warning: 'var(--warning-foreground)',
}

export const recordGroupToneColor = (tone: RecordGroupTone | undefined) =>
  tone ? toneColors[tone] : undefined

const vocabularyTone = {
  danger: 'danger',
  info: 'info',
  neutral: 'neutral',
  purple: 'info',
  success: 'success',
  teal: 'success',
  warning: 'warning',
} as const satisfies Record<PropertyTone, RecordGroupTone>

type RecordGroupStatus =
  | 'canceled'
  | 'draft'
  | 'lost'
  | 'open'
  | 'overdue'
  | 'paid'
  | 'pending'
  | 'published'
  | 'won'

const toneOf = (
  state: Exclude<RecordGroupStatus, 'canceled'>,
): RecordGroupTone => vocabularyTone[domainStateAppearance[state].tone]

export const recordGroupStatusTones = {
  canceled: vocabularyTone[statusAppearance.canceled.tone],
  draft: toneOf('draft'),
  lost: toneOf('lost'),
  open: toneOf('open'),
  overdue: toneOf('overdue'),
  paid: toneOf('paid'),
  pending: toneOf('pending'),
  published: toneOf('published'),
  won: toneOf('won'),
} as const satisfies Record<RecordGroupStatus, RecordGroupTone>
