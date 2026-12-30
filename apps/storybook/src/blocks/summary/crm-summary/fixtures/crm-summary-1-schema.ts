import { defineSummary } from '@tc96/blocks/summary'

export const crmSummary1PtBr = defineSummary({
  title: 'Resumo de vendas',
  labels: {
    empty: 'Nenhum dado de vendas ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo de vendas',
    loading: 'Carregando o resumo de vendas',
    retry: 'Tentar de novo',
  },
  stats: [
    {
      id: 'leads',
      kind: 'split',
      label: 'Leads sem contato',
      icon: 'lead',
      caption: { label: 'fora do prazo de resposta', alert: true },
      parts: [
        { id: 'onTime', tone: 'neutral' },
        { id: 'late', tone: 'danger' },
      ],
    },
    {
      id: 'followUps',
      kind: 'days',
      label: { one: 'Retornos hoje', other: 'Retornos em {count} dias' },
      icon: 'call',
      caption: { label: { one: 'atrasado', other: 'atrasados' }, alert: true },
    },
    {
      id: 'pipeline',
      kind: 'trend',
      label: 'Funil em aberto',
      icon: 'funnel',
      format: 'amount',
      caption: {
        label: { one: 'negócio parado', other: 'negócios parados' },
        alert: true,
      },
    },
    {
      id: 'won',
      kind: 'progress',
      label: 'Ganho no mês',
      icon: 'trophy',
      format: 'amount',
      caption: { format: 'amount', label: 'da meta de {value}' },
      progressLabel: 'Progresso da meta',
    },
  ],
})
