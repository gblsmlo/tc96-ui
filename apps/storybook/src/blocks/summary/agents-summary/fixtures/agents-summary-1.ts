import type { AgentsSummary1Value } from '@tc96/blocks/summary'

export const agentsSummary1Value: AgentsSummary1Value = {
  attention: {
    caption: '2026-12-10T15:30:00.000Z',
    parts: { approvals: 3, questions: 1 },
    value: 4,
  },
  cost: { caption: 2500, progress: { max: 2500, value: 1840 }, value: 1840 },
  runs: {
    caption: 8,
    history: [4, 6, 18, 42, 35, 51, 44, 48, 46, 48],
    value: 342,
  },
  success: {
    caption: 13,
    days: [
      { date: '2026-12-04', status: 'good', value: 0.971 },
      { date: '2026-12-05', status: 'good', value: 0.975 },
      { date: '2026-12-06', status: 'bad', value: 0.873 },
      { date: '2026-12-07', status: 'good', value: 0.97 },
      { date: '2026-12-08', status: 'good', value: 0.977 },
      { date: '2026-12-09', status: 'good', value: 0.968 },
      { date: '2026-12-10', status: 'good', value: 0.961 },
    ],
    value: 0.961,
  },
}
