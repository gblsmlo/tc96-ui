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

export const financeSummary2Texts = {
  title: 'Resumo da casa',
  labels: {
    empty: 'Nenhum dado da casa ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo da casa',
    loading: 'Carregando o resumo da casa',
    retry: 'Tentar de novo',
  },
  stats: {
    available: {
      label: 'Disponível para gastar',
      caption: {
        label: 'por dia até {date}',
      },
      parts: {
        spent: {
          label: 'Orçamento',
          value: '{amount} de {budget}',
        },
      },
    },
    balance: {
      label: 'Saldo em contas',
      caption: {
        label: 'previstos em {date}',
      },
    },
    investments: {
      label: 'Investimentos',
      caption: {
        label: 'no mês',
      },
    },
    result: {
      label: 'Resultado do mês',
    },
  },
} satisfies TextTree

export const financeSummary3Texts = {
  title: 'Resumo financeiro',
  stats: {
    receivables: {
      label: {
        one: 'A receber hoje',
        other: 'A receber em {count} dias',
      },
      caption: {
        label: 'vencidos',
      },
    },
  },
} satisfies TextTree
