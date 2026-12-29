import type { TimesheetWidget4Props } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-4'

export const timesheetWidget4Args = {
  startedAt: new Date(Date.now() - 2_537_000),
  task: { color: 'var(--chart-2)', label: 'Correção do aviso de atraso' },
} satisfies Omit<TimesheetWidget4Props, 'onTimerStart' | 'onTimerStop'>
