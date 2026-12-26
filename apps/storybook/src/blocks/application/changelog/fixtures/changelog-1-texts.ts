import type { Changelog1Labels } from '@tc96/blocks/application/changelog/changelog-1/types'

const labels: Changelog1Labels = {
  emptyDescription: 'As versões publicadas aparecem aqui.',
  emptyTitle: 'Nenhuma versão publicada',
  errorDescription: 'Tente novamente em instantes.',
  errorTitle: 'Não foi possível carregar o histórico de versões',
  loading: 'Carregando histórico de versões',
  retry: 'Tentar novamente',
  title: 'Histórico de versões',
  types: { fix: 'Correção', improvement: 'Melhoria', new: 'Novo' },
}

export const changelog1PtBr = { labels }
