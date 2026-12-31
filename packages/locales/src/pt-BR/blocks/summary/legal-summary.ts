import type { TextTree } from '@tc96/core/texts'

export const legalSummary1Texts = {
  title: 'Resumo jurídico',
  labels: {
    empty: 'Nenhum dado jurídico ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo jurídico',
    loading: 'Carregando o resumo jurídico',
    retry: 'Tentar de novo',
  },
  stats: {
    deadlines: {
      label: {
        one: 'Prazos em 1 dia útil',
        other: 'Prazos em {count} dias úteis',
      },
      caption: {
        label: {
          one: 'vencido',
          other: 'vencidos',
        },
      },
    },
    publications: {
      label: 'Publicações a tratar',
      caption: {
        label: 'há mais de 2 dias',
      },
      parts: {
        arrivedToday: {
          label: 'de hoje',
        },
        waiting: {
          label: 'há até 2 dias',
        },
      },
    },
    hearings: {
      label: 'Audiências na semana',
      caption: {
        label: 'a próxima',
        empty: 'nenhuma marcada',
      },
    },
    cases: {
      label: 'Casos ativos',
      caption: {
        label: 'sem próxima ação',
      },
      progressLabel: 'Casos com próxima ação',
    },
  },
} satisfies TextTree
