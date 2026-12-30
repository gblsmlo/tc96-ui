import type { FinanceSummary1Value } from '@tc96/blocks/summary'

export const financeSummary1Value: FinanceSummary1Value = {
  cash: {
    caption: 0.062,
    history: [
      45_430, 44_100, 45_900, 43_800, 44_700, 46_300, 45_200, 46_900, 47_400,
      48_250,
    ],
    value: 48_250,
  },
  payables: {
    caption: 3100,
    days: [
      { date: '2026-12-10', value: 3100 },
      { date: '2026-12-11', value: 0 },
      { date: '2026-12-12', value: 1450 },
      { date: '2026-12-13', value: 0 },
      { date: '2026-12-14', value: 4200 },
      { date: '2026-12-15', value: 1260 },
      { date: '2026-12-16', value: 2450 },
    ],
    value: 12_460,
  },
  receivables: {
    caption: 5800,
    parts: { open: 26_600, overdue: 5800 },
    value: 32_400,
  },
  result: { parts: { expenses: 31_860, income: 41_200 }, value: 9340 },
}
