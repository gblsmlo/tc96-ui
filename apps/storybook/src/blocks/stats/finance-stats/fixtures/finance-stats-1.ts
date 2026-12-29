import type { FinanceStats1Summary } from '@tc96/blocks/stats/finance-stats/finance-stats-1'

export const financeStats1Summary: FinanceStats1Summary = {
  cash: {
    balance: 48_250,
    change: 0.062,
    history: [
      45_430, 44_100, 45_900, 43_800, 44_700, 46_300, 45_200, 46_900, 47_400,
      48_250,
    ],
  },
  payables: {
    days: [
      { amount: 3100, date: '2026-12-10' },
      { amount: 0, date: '2026-12-11' },
      { amount: 1450, date: '2026-12-12' },
      { amount: 0, date: '2026-12-13' },
      { amount: 4200, date: '2026-12-14' },
      { amount: 1260, date: '2026-12-15' },
      { amount: 2450, date: '2026-12-16' },
    ],
    today: '2026-12-10',
  },
  receivables: { overdue: 5800, total: 32_400 },
  result: { expenses: 31_860, income: 41_200 },
}
