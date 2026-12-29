import type { TimesheetWidget2Props } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-2'
import { timesheetProjects } from './timesheet-projects.ts'

export const timesheetWidget2Args: Omit<
  TimesheetWidget2Props,
  'onMinutesChange'
> = {
  activities: [
    {
      id: 'checkout',
      label: 'Revisão do fluxo de checkout',
      minutes: { '2026-12-07': 210, '2026-12-08': 300, '2026-12-10': 95 },
      projectId: 'portal',
    },
    {
      id: 'route',
      label: 'Mapa da rota do entregador',
      minutes: { '2026-12-07': 195, '2026-12-09': 375 },
      projectId: 'deliveries',
    },
    {
      id: 'delay',
      label: 'Correção do aviso de atraso',
      minutes: { '2026-12-08': 150, '2026-12-10': 130 },
      projectId: 'deliveries',
    },
    {
      id: 'meeting',
      label: 'Reunião de acompanhamento',
      minutes: {
        '2026-12-07': 60,
        '2026-12-08': 30,
        '2026-12-09': 120,
        '2026-12-10': 30,
      },
      projectId: 'internal',
    },
  ],
  activityOptions: [
    { id: 'invoice', label: 'Tela de segunda via de boleto' },
    { id: 'interviews', label: 'Conversa com candidatos' },
  ],
  locale: 'pt-BR',
  projects: timesheetProjects,
  title: 'Horas da semana',
  weekStart: '2026-12-07',
}
