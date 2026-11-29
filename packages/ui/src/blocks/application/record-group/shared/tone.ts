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

export const recordGroupStatusTones = {
  canceled: 'neutral',
  draft: 'warning',
  lost: 'danger',
  open: 'info',
  overdue: 'danger',
  paid: 'success',
  pending: 'warning',
  published: 'success',
  won: 'success',
} as const satisfies Record<string, RecordGroupTone>
