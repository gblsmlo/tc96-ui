import type { TextTree } from '@tc96/core/texts'

export const tasksSummary1Texts = {
  title: 'Resumo das tarefas',
  labels: {
    empty: 'Nenhuma tarefa ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo das tarefas',
    loading: 'Carregando o resumo das tarefas',
    retry: 'Tentar de novo',
  },
  stats: {
    due: {
      label: {
        one: 'Vencem hoje',
        other: 'Vencem em {count} dias',
      },
      caption: {
        label: {
          one: 'atrasada',
          other: 'atrasadas',
        },
      },
    },
    blocked: {
      label: 'Tarefas bloqueadas',
      caption: {
        label: {
          one: 'parada há mais de 3 dias',
          other: 'paradas há mais de 3 dias',
        },
      },
    },
    open: {
      label: 'Tarefas em aberto',
      caption: {
        label: 'sem responsável',
      },
      progressLabel: 'Tarefas com responsável',
    },
    completed: {
      label: 'Concluídas na semana',
      caption: {
        label: 'sobre a semana anterior',
      },
    },
  },
} satisfies TextTree
