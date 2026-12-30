import type { LegalSummary1Value } from '@tc96/blocks/summary'

export const legalSummary1Value: LegalSummary1Value = {
  cases: { caption: 9, progress: { max: 186, value: 177 }, value: 186 },
  deadlines: {
    caption: 2,
    days: [
      { date: '2026-12-10', value: 3 },
      { date: '2026-12-11', value: 4 },
      { date: '2026-12-14', value: 2 },
      { date: '2026-12-15', value: 1 },
      { date: '2026-12-16', value: 4 },
    ],
    value: 14,
  },
  hearings: {
    caption: '2026-12-11T17:00:00.000Z',
    next: { name: '2ª Vara Cível' },
    value: 5,
  },
  publications: {
    caption: 2,
    parts: { arrivedToday: 15, late: 2, waiting: 6 },
    value: 23,
  },
}
