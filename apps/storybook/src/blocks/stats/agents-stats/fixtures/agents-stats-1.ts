import type { AgentsStats1Summary } from '@tc96/blocks/stats/agents-stats/agents-stats-1'

export const agentsStats1Now = new Date('2026-12-10T17:30:00.000Z')

export const agentsStats1Summary: AgentsStats1Summary = {
  attention: {
    approvals: 3,
    questions: 1,
    waitingSince: '2026-12-10T15:30:00.000Z',
  },
  cost: { budget: 2500, spent: 1840 },
  runs: {
    history: [4, 6, 18, 42, 35, 51, 44, 48, 46, 48],
    running: 8,
    today: 342,
  },
  success: {
    days: [
      { date: '2026-12-04', failed: 9, succeeded: 301 },
      { date: '2026-12-05', failed: 3, succeeded: 118 },
      { date: '2026-12-06', failed: 14, succeeded: 96 },
      { date: '2026-12-07', failed: 10, succeeded: 322 },
      { date: '2026-12-08', failed: 8, succeeded: 340 },
      { date: '2026-12-09', failed: 11, succeeded: 335 },
      { date: '2026-12-10', failed: 13, succeeded: 321 },
    ],
    target: 0.95,
  },
  today: '2026-12-10',
}
