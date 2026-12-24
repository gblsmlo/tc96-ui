import type { StreakWidgetProps } from '@tc96/patterns'

export const streakWidgetArgs = {
  days: 2,
  title: 'Streak',
  week: [
    { active: true, id: '2026-09-27', label: 'Sun' },
    { active: false, id: '2026-09-28', label: 'Mon' },
    { active: true, id: '2026-09-29', label: 'Tue' },
    { active: true, id: '2026-09-30', label: 'Wed' },
    { active: false, id: '2026-10-01', label: 'Thu' },
    { active: true, id: '2026-10-02', label: 'Fri' },
    { active: true, id: '2026-10-03', label: 'Sat', today: true },
  ],
} satisfies StreakWidgetProps
