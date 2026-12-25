import type { GamificationWidget6Props } from '@tc96/blocks/application/gamification/widget/gamification-widget-6'

export const gamificationWidget6Args = {
  days: 2,
  title: 'Sequência',
  week: [
    { active: true, id: '2026-09-27', label: 'dom.' },
    { active: false, id: '2026-09-28', label: 'seg.' },
    { active: true, id: '2026-09-29', label: 'ter.' },
    { active: true, id: '2026-09-30', label: 'qua.' },
    { active: false, id: '2026-10-01', label: 'qui.' },
    { active: true, id: '2026-10-02', label: 'sex.' },
    { active: true, id: '2026-10-03', label: 'sáb.', today: true },
  ],
} satisfies GamificationWidget6Props
