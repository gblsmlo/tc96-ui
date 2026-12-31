import type { PatternTexts } from '@tc96/patterns/locale/types'

export const calendarView: PatternTexts['calendarView'] = {
  allDay: 'Dia inteiro',
  moveRecord: (label) => `Mover ${label}`,
  showAll: (count, day) => `Mostrar todos os ${count} itens de ${day}`,
  showMore: (count, day) =>
    `Mostrar mais ${count} ${count === 1 ? 'item' : 'itens'} de ${day}`,
}
