import type { AgendaWidgetProps } from '@tc96/patterns'

export const agendaWidgetArgs = {
  defaultSelected: new Date(2026, 3, 15),
  events: [
    {
      date: '2026-04-15',
      endLabel: '10:30 AM',
      id: 'gym',
      startLabel: '9:30 AM',
      title: 'Gym',
    },
    {
      color: 'var(--chart-2)',
      date: '2026-04-15',
      endLabel: '6:30 PM',
      id: 'yoga',
      startLabel: '5:30 PM',
      title: 'Yoga class',
    },
    {
      color: 'var(--chart-3)',
      date: '2026-04-17',
      endLabel: '11:00 AM',
      id: 'review',
      startLabel: '10:00 AM',
      title: 'Design review',
    },
  ],
  title: 'Agenda',
} satisfies AgendaWidgetProps
