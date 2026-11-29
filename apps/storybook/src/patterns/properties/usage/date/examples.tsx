import { ptBR } from '@daypicker/react/locale'
import { DateProperty } from '@tc96/ui/patterns'
import { ptBRPropertyLabels } from '../../properties-labels.ts'
import { DateAndTimeBadge, StatefulDate } from './date-layouts.tsx'

export function TargetDate() {
  return (
    <StatefulDate
      ariaLabel="Data prevista"
      calendarLocale={ptBR}
      locale="pt-BR"
      timeZone="UTC"
      value="2026-08-28T12:00:00.000Z"
      labels={{ clear: 'Limpar previsão', fallback: 'Sem previsão' }}
    />
  )
}

export function OverdueInvoice() {
  return (
    <StatefulDate
      ariaLabel="Vencimento"
      calendarLocale={ptBR}
      displayLabel="14 nov · venceu"
      isOverdue
      locale="pt-BR"
      timeZone="UTC"
      value="2026-11-14T12:00:00.000Z"
    />
  )
}

export function Deadline() {
  return (
    <StatefulDate
      ariaLabel="Prazo"
      calendarLocale={ptBR}
      locale="pt-BR"
      timeZone="UTC"
      value="2026-06-19T12:00:00.000Z"
      labels={{ fallback: 'Sem prazo' }}
    />
  )
}

export function LastActivity() {
  return (
    <DateProperty
      displayLabel="há 53 minutos"
      locale="pt-BR"
      readOnly
      timeZone="America/Sao_Paulo"
      tooltip
      value="2026-11-13T17:07:00.000Z"
      variant="plain"
      labels={ptBRPropertyLabels.date}
    />
  )
}

export function DateAndTime() {
  return <DateAndTimeBadge initialValue="2026-06-19T14:30:00.000Z" />
}
