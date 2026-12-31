import type { TextTree } from '@tc96/core/texts'

export const agentsSummary1Texts = {
  title: 'Resumo dos agentes',
  labels: {
    empty: 'Nenhuma atividade de agentes ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo dos agentes',
    loading: 'Carregando o resumo dos agentes',
    retry: 'Tentar de novo',
  },
  stats: {
    attention: {
      label: 'Aguardando você',
      caption: {
        label: 'mais antigo {value}',
      },
      parts: {
        approvals: {
          label: 'Aprovações',
        },
        questions: {
          label: 'Perguntas',
        },
      },
    },
    runs: {
      label: 'Execuções hoje',
      caption: {
        label: 'em andamento',
      },
    },
    success: {
      label: 'Taxa de sucesso',
      noValue: 'Sem execuções',
      caption: {
        label: {
          one: 'falha hoje',
          other: 'falhas hoje',
        },
      },
    },
    cost: {
      label: 'Custo no mês',
      caption: {
        label: 'de {value} do orçamento',
      },
      progressLabel: 'Orçamento usado',
    },
  },
} satisfies TextTree
