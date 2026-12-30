import { defineSummary } from '@tc96/blocks/summary'

export const legalSummary1PtBr = defineSummary({
  title: 'Resumo jurídico',
  labels: {
    empty: 'Nenhum dado jurídico ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo jurídico',
    loading: 'Carregando o resumo jurídico',
    retry: 'Tentar de novo',
  },
  stats: [
    {
      id: 'deadlines',
      kind: 'days',
      label: {
        one: 'Prazos em 1 dia útil',
        other: 'Prazos em {count} dias úteis',
      },
      icon: 'due',
      caption: { label: { one: 'vencido', other: 'vencidos' }, alert: true },
    },
    {
      id: 'publications',
      kind: 'split',
      label: 'Publicações a tratar',
      icon: 'publication',
      caption: { label: 'há mais de 2 dias', alert: true },
      parts: [
        { id: 'arrivedToday', label: 'de hoje', tone: 'light' },
        { id: 'waiting', label: 'há até 2 dias', tone: 'strong' },
        { id: 'late', tone: 'danger' },
      ],
    },
    {
      id: 'hearings',
      kind: 'next',
      label: 'Audiências na semana',
      icon: 'calendar',
      caption: {
        format: 'dateTime',
        label: 'a próxima',
        empty: 'nenhuma marcada',
      },
    },
    {
      id: 'cases',
      kind: 'progress',
      label: 'Casos ativos',
      icon: 'case',
      caption: { label: 'sem próxima ação', alert: true },
      progressLabel: 'Casos com próxima ação',
    },
  ],
})
