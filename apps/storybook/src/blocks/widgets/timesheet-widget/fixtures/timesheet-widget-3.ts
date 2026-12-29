import type { TimesheetWidget3Props } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-3'

export const timesheetWidget3Args = {
  days: [
    { day: '2026-12-10', minutes: 95 },
    { day: '2026-12-08', minutes: 300 },
    { day: '2026-12-07', minutes: 210 },
  ],
  estimate: 720,
  locale: 'pt-BR',
  title: 'Tempo na tarefa',
  today: '2026-12-10',
} satisfies Omit<TimesheetWidget3Props, 'onLog'>
