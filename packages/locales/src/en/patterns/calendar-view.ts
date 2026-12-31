import type { PatternTexts } from '@tc96/patterns/locale/types'

export const calendarView: PatternTexts['calendarView'] = {
  allDay: 'All day',
  moveRecord: (label) => `Move ${label}`,
  showAll: (count, day) => `Show all ${count} items on ${day}`,
  showMore: (count, day) =>
    `Show ${count} more ${count === 1 ? 'item' : 'items'} on ${day}`,
}
