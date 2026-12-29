import type { LegalStats1Summary } from '@tc96/blocks/stats/legal-stats/legal-stats-1'

export const legalStats1Summary: LegalStats1Summary = {
  cases: { active: 186, withoutNextAction: 9 },
  deadlines: {
    days: [
      { count: 3, date: '2026-12-10' },
      { count: 4, date: '2026-12-11' },
      { count: 2, date: '2026-12-14' },
      { count: 1, date: '2026-12-15' },
      { count: 4, date: '2026-12-16' },
    ],
    overdue: 2,
  },
  hearings: {
    count: 5,
    next: { place: '2ª Vara Cível', startsAt: '2026-12-11T17:00:00.000Z' },
  },
  publications: { arrivedToday: 15, late: 2, waiting: 6 },
  today: '2026-12-10',
}
