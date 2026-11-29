import { ptBR } from '@daypicker/react/locale'
import { StatefulDateRange } from './date-range-layouts.tsx'

export function CampaignValidity() {
  return (
    <StatefulDateRange
      ariaLabel="Vigência da campanha"
      calendarLocale={ptBR}
      locale="pt-BR"
      value={{ from: new Date(2026, 5, 19), to: new Date(2026, 5, 26) }}
      labels={{ clear: 'Limpar vigência', fallback: 'Sem vigência' }}
    />
  )
}

export function OpenEndedCampaign() {
  return (
    <StatefulDateRange
      ariaLabel="Vigência da campanha"
      calendarLocale={ptBR}
      locale="pt-BR"
      value={{ from: new Date(2026, 5, 19), to: undefined }}
      labels={{ clear: 'Limpar vigência', fallback: 'Sem vigência' }}
    />
  )
}

export function SupportWindow() {
  return (
    <StatefulDateRange
      ariaLabel="Janela de suporte"
      calendarLocale={ptBR}
      locale="pt-BR"
      value={{ from: new Date(2026, 5, 1), to: new Date(2026, 6, 31) }}
    />
  )
}

export function ReportingInterval() {
  return (
    <StatefulDateRange
      ariaLabel="Período do relatório"
      displayLabel="2º trimestre de 2026"
      locale="pt-BR"
      readOnly
      value={{ from: new Date(2026, 3, 1), to: new Date(2026, 5, 30) }}
      variant="plain"
    />
  )
}
