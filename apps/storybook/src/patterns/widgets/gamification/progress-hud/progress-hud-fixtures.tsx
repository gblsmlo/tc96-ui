import type { ProgressHudProps } from '@tc96/patterns'

export const progressHudArgs = {
  achievements: { total: 3, unlocked: 1 },
  'aria-label': 'Your progress',
  level: 4,
  streakDays: 2,
  xp: { current: 180, target: 250, total: 930 },
} satisfies ProgressHudProps
