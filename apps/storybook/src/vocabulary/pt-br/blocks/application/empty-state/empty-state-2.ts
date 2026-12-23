import type { EmptyState2Labels } from '@tc96/blocks/application/empty-state/empty-state-2/types'

const labels: EmptyState2Labels = {
  clear: 'Limpar busca',
  description: 'Confira a ortografia ou tente termos mais curtos e gerais.',
  suggestions: 'Tente buscar por',
  title: (query) => `Nenhum resultado para “${query}”`,
}

export const emptyState2PtBr = { labels }
