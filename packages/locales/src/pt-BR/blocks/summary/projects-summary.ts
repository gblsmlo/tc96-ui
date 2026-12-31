import type { TextTree } from '@tc96/core/texts'

export const projectsSummary1Texts = {
  title: 'Resumo dos projetos',
  labels: {
    empty: 'Nenhum projeto ainda',
    errorDescription: 'Verifique a conexão e tente de novo.',
    errorTitle: 'Não foi possível carregar o resumo dos projetos',
    loading: 'Carregando o resumo dos projetos',
    retry: 'Tentar de novo',
  },
  stats: {
    active: {
      label: 'Projetos ativos',
      caption: {
        label: 'fora do plano',
      },
      parts: {
        onTrack: {
          label: 'no plano',
        },
        atRisk: {
          label: 'em risco',
        },
      },
    },
    milestones: {
      label: 'Marcos no mês',
      caption: {
        label: {
          one: 'atrasado',
          other: 'atrasados',
        },
      },
      nextLabel: 'Próximo',
    },
    hours: {
      label: 'Horas no mês',
      caption: {
        label: 'de {value} planejadas',
      },
      progressLabel: 'Horas registradas das planejadas',
    },
    cost: {
      label: 'Custo no mês',
      caption: {
        label: {
          one: 'projeto acima do orçamento',
          other: 'projetos acima do orçamento',
        },
      },
    },
  },
} satisfies TextTree
