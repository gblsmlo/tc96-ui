import type { PatternTexts } from '@tc96/patterns/locale/types'

export const widgets: PatternTexts['widgets'] = {
  activities: 'Atividades',
  filterActivities: 'Filtrar',
  load: {
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar os dados',
    loading: 'Carregando',
    retry: 'Tentar novamente',
  },
  noActivities: 'Nenhuma atividade',
  people: 'Pessoas',
  period: 'Período',
  trend: { down: 'Queda', flat: 'Sem mudança', up: 'Alta' },
  viewAll: (hidden) => `Ver tudo (+${hidden})`,
  viewLess: 'Ver menos',
}
