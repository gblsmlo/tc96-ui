import type { CrmSummary1Value } from '@tc96/blocks/summary'

export const crmSummary1Value: CrmSummary1Value = {
  followUps: {
    caption: 3,
    days: [
      { date: '2026-12-10', value: 6 },
      { date: '2026-12-11', value: 4 },
      { date: '2026-12-12', value: 0 },
      { date: '2026-12-13', value: 0 },
      { date: '2026-12-14', value: 5 },
      { date: '2026-12-15', value: 2 },
      { date: '2026-12-16', value: 1 },
    ],
    value: 18,
  },
  leads: { caption: 2, parts: { late: 2, onTime: 7 }, value: 9 },
  pipeline: {
    caption: 4,
    history: [
      96_000, 104_500, 101_200, 112_800, 109_400, 118_000, 126_300, 121_700,
      131_900, 138_500,
    ],
    value: 138_500,
  },
  won: {
    caption: 80_000,
    progress: { max: 80_000, value: 62_000 },
    value: 62_000,
  },
}
