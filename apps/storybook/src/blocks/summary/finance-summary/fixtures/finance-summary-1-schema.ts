import { defineSummary } from '@tc96/blocks/summary'

export const financeSummary1PtBr = defineSummary({
  title: 'Resumo financeiro',
  labels: {
    empty: 'Nenhum dado financeiro ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo financeiro',
    loading: 'Carregando o resumo financeiro',
    retry: 'Tentar de novo',
  },
  stats: [
    {
      id: 'cash',
      kind: 'trend',
      label: 'Saldo em caixa',
      icon: 'wallet',
      format: 'amount',
      caption: {
        format: 'trend',
        label: 'no mês',
        directions: { down: 'Queda de', flat: 'Sem mudança', up: 'Alta de' },
      },
    },
    {
      id: 'receivables',
      kind: 'split',
      label: 'A receber',
      icon: 'receivable',
      format: 'amount',
      caption: { format: 'amount', label: 'vencidos', alert: true },
      parts: [
        { id: 'open', tone: 'neutral' },
        { id: 'overdue', tone: 'danger' },
      ],
    },
    {
      id: 'payables',
      kind: 'days',
      label: { one: 'A pagar hoje', other: 'A pagar em {count} dias' },
      icon: 'bill',
      format: 'amount',
      caption: { format: 'amount', label: 'hoje' },
    },
    {
      id: 'result',
      kind: 'compare',
      label: 'Resultado do mês',
      icon: 'balance',
      format: 'amount',
      signed: true,
      parts: [
        { id: 'income', label: 'Entrou', tone: 'success' },
        { id: 'expenses', label: 'Saiu', tone: 'solid' },
      ],
    },
  ],
})
