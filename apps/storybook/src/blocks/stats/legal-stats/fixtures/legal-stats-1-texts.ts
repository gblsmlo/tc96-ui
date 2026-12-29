import type { LegalStats1Props } from '@tc96/blocks/stats/legal-stats/legal-stats-1'

export const legalStats1PtBr: Pick<
  LegalStats1Props,
  'labels' | 'locale' | 'timeZone'
> = {
  labels: {
    arrivedToday: 'de hoje',
    cases: 'Casos ativos',
    deadlines: (days) =>
      days === 1 ? 'Prazos em 1 dia útil' : `Prazos em ${days} dias úteis`,
    empty: 'Nenhum dado jurídico ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo jurídico',
    hearings: 'Audiências na semana',
    late: () => 'há mais de 2 dias',
    loading: 'Carregando o resumo jurídico',
    nextHearing: 'a próxima',
    noHearing: 'nenhuma marcada',
    overdue: (count) => (count === 1 ? 'vencido' : 'vencidos'),
    publications: 'Publicações a tratar',
    retry: 'Tentar de novo',
    title: 'Resumo jurídico',
    waiting: 'há até 2 dias',
    withNextAction: 'Casos com próxima ação',
    withoutNextAction: 'sem próxima ação',
  },
  locale: 'pt-BR',
  timeZone: 'America/Sao_Paulo',
}
