import { ptBR } from '@daypicker/react/locale'
import { emptyScheduleValue, ScheduleProperty } from '@tc96/ui/patterns'
import { ptBRPropertyLabels } from '../../properties-labels.ts'
import { scheduleToday } from './schedule-data.ts'
import { StatefulSchedule } from './schedule-layouts.tsx'

export const PipelineMeeting = () => (
  <dl className="grid grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">Evento</dt>
    <dd>Revisão semanal do pipeline</dd>
    <dt className="text-muted-foreground">Data</dt>
    <dd>
      <StatefulSchedule
        ariaLabel="Data"
        calendarLocale={ptBR}
        today={scheduleToday}
        value={{
          allDay: false,
          endTime: '10:00',
          frequency: 'weekly',
          from: new Date(2026, 9, 12),
          reminders: ['10', '60'],
          startTime: '09:00',
          until: null,
        }}
      />
    </dd>
  </dl>
)

export const TaskDeadline = () => (
  <dl className="grid grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">Tarefa</dt>
    <dd>Protocolar recurso no TRT</dd>
    <dt className="text-muted-foreground">Prazo</dt>
    <dd>
      <StatefulSchedule
        ariaLabel="Prazo"
        calendarLocale={ptBR}
        dateOnly
        today={scheduleToday}
        value={{ ...emptyScheduleValue, from: new Date(2026, 9, 16) }}
        labels={{ fallback: 'Sem prazo' }}
      />
    </dd>
  </dl>
)

export const QuarterlyReview = () => (
  <dl className="grid grid-cols-[6rem_1fr] items-center gap-x-4 gap-y-3 text-sm">
    <dt className="text-muted-foreground">Evento</dt>
    <dd>Revisão trimestral de resultados</dd>
    <dt className="text-muted-foreground">Data</dt>
    <dd>
      <StatefulSchedule
        ariaLabel="Data"
        calendarLocale={ptBR}
        recurrenceOptions={[
          { label: 'Mensalmente', value: 'monthly' },
          { label: 'Trimestralmente', value: 'quarterly' },
        ]}
        reminderOptions={[
          { label: '1 hora antes', value: '60' },
          { label: '1 dia antes', value: '1440' },
        ]}
        today={scheduleToday}
        value={{
          allDay: false,
          endTime: '16:30',
          frequency: 'quarterly',
          from: new Date(2026, 10, 3),
          reminders: ['1440'],
          startTime: '15:00',
          until: null,
        }}
      />
    </dd>
  </dl>
)

export const ReadOnlyAgenda = () => (
  <ul className="flex w-80 flex-col gap-2 text-sm">
    <li className="flex items-center justify-between gap-4">
      <span>Ligar para Acme Corp</span>
      <ScheduleProperty
        locale="pt-BR"
        ariaLabel="Data"
        value={{
          ...emptyScheduleValue,
          allDay: false,
          from: new Date(2026, 9, 8),
          startTime: '10:30',
        }}
        variant="plain"
        labels={ptBRPropertyLabels.schedule}
      />
    </li>
    <li className="flex items-center justify-between gap-4">
      <span>Enviar proposta revisada</span>
      <ScheduleProperty
        locale="pt-BR"
        ariaLabel="Data"
        value={{ ...emptyScheduleValue, from: new Date(2026, 9, 9) }}
        variant="plain"
        labels={ptBRPropertyLabels.schedule}
      />
    </li>
    <li className="flex items-center justify-between gap-4">
      <span>Reunião de status</span>
      <ScheduleProperty
        locale="pt-BR"
        ariaLabel="Data"
        value={{
          allDay: false,
          endTime: '15:30',
          frequency: 'weekdays',
          from: new Date(2026, 9, 7),
          reminders: [],
          startTime: '15:00',
          until: null,
        }}
        variant="plain"
        labels={ptBRPropertyLabels.schedule}
      />
    </li>
  </ul>
)
