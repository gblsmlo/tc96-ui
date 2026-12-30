import type { TasksSummary1Value } from '@tc96/blocks/summary'

export const tasksSummary1Value: TasksSummary1Value = {
  blocked: { caption: 2, parts: { recent: 3, stuck: 2 }, value: 5 },
  completed: {
    caption: 0.12,
    history: [19, 22, 17, 24, 21, 26, 23, 25, 28],
    value: 28,
  },
  due: {
    caption: 4,
    days: [
      { date: '2026-12-10', value: 5 },
      { date: '2026-12-11', value: 7 },
      { date: '2026-12-12', value: 0 },
      { date: '2026-12-13', value: 0 },
      { date: '2026-12-14', value: 4 },
      { date: '2026-12-15', value: 3 },
      { date: '2026-12-16', value: 2 },
    ],
    value: 21,
  },
  open: { caption: 6, progress: { max: 64, value: 58 }, value: 64 },
}
