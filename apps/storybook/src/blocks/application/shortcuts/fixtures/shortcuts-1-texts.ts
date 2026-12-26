import { sectionLoadLabels } from '../../shared/section-load-labels-texts.ts'
import type { Shortcuts1Labels } from '@tc96/blocks/application/shortcuts/shortcuts-1/types'

const labels: Shortcuts1Labels = {
  ...sectionLoadLabels,
  errorTitle: 'Não foi possível carregar os atalhos',
  loading: 'Carregando atalhos',
  emptyDescription: 'Os atalhos disponíveis para você aparecem aqui.',
  emptyTitle: 'Nenhum atalho disponível',
  title: 'Atalhos rápidos',
}

export const shortcuts1PtBr = { labels }
