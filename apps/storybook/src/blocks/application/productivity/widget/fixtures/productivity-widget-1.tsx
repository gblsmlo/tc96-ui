import { ptBR } from '@daypicker/react/locale'
import type { ProductivityWidget1Props } from '@tc96/blocks/application/productivity/widget/productivity-widget-1'

export const productivityWidget1Args = {
  calendarProps: { locale: ptBR },
  defaultSelected: new Date(2026, 3, 15),
  events: [
    {
      date: '2026-04-15',
      endLabel: '10:30',
      id: 'gym',
      startLabel: '09:30',
      title: 'Academia',
    },
    {
      color: 'var(--chart-2)',
      date: '2026-04-15',
      endLabel: '18:30',
      id: 'yoga',
      startLabel: '17:30',
      title: 'Aula de ioga',
    },
    {
      color: 'var(--chart-3)',
      date: '2026-04-17',
      endLabel: '11:00',
      id: 'review',
      startLabel: '10:00',
      title: 'Revisão de design',
    },
  ],
  title: 'Agenda',
} satisfies ProductivityWidget1Props
