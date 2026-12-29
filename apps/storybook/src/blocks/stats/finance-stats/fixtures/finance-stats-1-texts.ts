import type { FinanceStats1Props } from '@tc96/blocks/stats/finance-stats/finance-stats-1'

export const financeStats1PtBr: Pick<FinanceStats1Props, 'format' | 'labels'> =
  {
    format: { currency: 'BRL', locale: 'pt-BR' },
    labels: {
      cash: 'Saldo em caixa',
      cashChange: 'no mês',
      dueToday: 'hoje',
      empty: 'Nenhum dado financeiro ainda',
      errorDescription: 'Verifique a conexão e tente de novo.',
      errorTitle: 'Não foi possível carregar o resumo financeiro',
      expenses: 'Saiu',
      income: 'Entrou',
      loading: 'Carregando o resumo financeiro',
      overdue: 'vencidos',
      payables: (days) =>
        days === 1 ? 'A pagar hoje' : `A pagar em ${days} dias`,
      receivables: 'A receber',
      result: 'Resultado do mês',
      retry: 'Tentar de novo',
      title: 'Resumo financeiro',
      trend: { down: 'Queda de', flat: 'Sem mudança', up: 'Alta de' },
    },
  }
