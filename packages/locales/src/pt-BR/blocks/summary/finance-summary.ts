import type { TextTree } from '@tc96/core/texts'

export const financeSummary1Texts = {
  title: 'Resumo financeiro',
  labels: {
    empty: 'Nenhum dado financeiro ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo financeiro',
    loading: 'Carregando o resumo financeiro',
    retry: 'Tentar de novo',
  },
  stats: {
    cash: {
      label: 'Saldo em caixa',
      caption: {
        label: 'no mês',
      },
    },
    receivables: {
      label: 'A receber',
      caption: {
        label: 'vencidos',
      },
    },
    payables: {
      label: {
        one: 'A pagar hoje',
        other: 'A pagar em {count} dias',
      },
      caption: {
        label: 'hoje',
      },
    },
    result: {
      label: 'Resultado do mês',
      parts: {
        income: {
          label: 'Entrou',
        },
        expenses: {
          label: 'Saiu',
        },
      },
    },
  },
} satisfies TextTree
