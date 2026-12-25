import type { GamificationWidget4Props } from '@tc96/blocks/application/gamification/widget/gamification-widget-4'

export const gamificationWidget4Args = {
  achievements: { total: 3, unlocked: 1 },
  level: 4,
  streakDays: 2,
  xp: { current: 180, target: 250, total: 930 },
} satisfies GamificationWidget4Props
