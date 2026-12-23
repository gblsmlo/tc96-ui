import type { CalendarViewLabels } from '@tc96/patterns'

const labels: CalendarViewLabels = {
  allDay: 'Dia inteiro',
  moveRecord: (label) => `Mover ${label}`,
  showAll: (count, day) => `Mostrar todos os ${count} itens de ${day}`,
  showMore: (count, day) =>
    `Mostrar mais ${count} ${count === 1 ? 'item' : 'itens'} de ${day}`,
}

export const calendarViewPtBr = { labels }
