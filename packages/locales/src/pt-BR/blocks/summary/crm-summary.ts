import type { TextTree } from '@tc96/core/texts'

export const crmSummary1Texts = {
  title: 'Resumo de vendas',
  labels: {
    empty: 'Nenhum dado de vendas ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo de vendas',
    loading: 'Carregando o resumo de vendas',
    retry: 'Tentar de novo',
  },
  stats: {
    leads: {
      label: 'Leads sem contato',
      caption: {
        label: 'fora do prazo de resposta',
      },
    },
    followUps: {
      label: {
        one: 'Retornos hoje',
        other: 'Retornos em {count} dias',
      },
      caption: {
        label: {
          one: 'atrasado',
          other: 'atrasados',
        },
      },
    },
    pipeline: {
      label: 'Funil em aberto',
      caption: {
        label: {
          one: 'negócio parado',
          other: 'negócios parados',
        },
      },
    },
    won: {
      label: 'Ganho no mês',
      caption: {
        label: 'da meta de {value}',
      },
      progressLabel: 'Progresso da meta',
    },
  },
} satisfies TextTree
