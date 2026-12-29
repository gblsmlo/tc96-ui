import type { TimesheetWidget1Props } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-1'
import { timesheetProjects } from './timesheet-projects.ts'

const checkout = {
  description: 'Revisão do fluxo de checkout',
  projectId: 'portal',
}
const route = {
  description: 'Mapa da rota do entregador',
  projectId: 'deliveries',
}
const delay = {
  description: 'Correção do aviso de atraso',
  projectId: 'deliveries',
}
const meeting = {
  description: 'Reunião de acompanhamento',
  projectId: 'internal',
}

export const timesheetWidget1Args = {
  entries: [
    { ...checkout, day: '2026-12-07', id: 'mon-checkout', minutes: 210 },
    { ...route, day: '2026-12-07', id: 'mon-route', minutes: 195 },
    { ...meeting, day: '2026-12-07', id: 'mon-meeting', minutes: 60 },
    { ...checkout, day: '2026-12-08', id: 'tue-checkout', minutes: 300 },
    { ...delay, day: '2026-12-08', id: 'tue-delay', minutes: 150 },
    { ...meeting, day: '2026-12-08', id: 'tue-meeting', minutes: 30 },
    { ...route, day: '2026-12-09', id: 'wed-route', minutes: 375 },
    { ...meeting, day: '2026-12-09', id: 'wed-meeting', minutes: 120 },
    { ...checkout, day: '2026-12-10', id: 'thu-checkout', minutes: 95 },
    { ...delay, day: '2026-12-10', id: 'thu-delay', minutes: 130 },
    { ...meeting, day: '2026-12-10', id: 'thu-meeting', minutes: 30 },
  ],
  locale: 'pt-BR',
  projects: timesheetProjects,
  title: 'Folha de horas',
  today: '2026-12-10',
  weekStart: '2026-12-07',
  weekTarget: 2400,
} satisfies Omit<
  TimesheetWidget1Props,
  'onEntryAdd' | 'onEntryChange' | 'onEntryRemove'
>
