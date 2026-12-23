import { listLoadLabels } from './shared.ts'
import type { List5Labels } from '@tc96/blocks/application/list/list-5/types'

const labels: List5Labels = {
  ...listLoadLabels,
  errorTitle: 'Não foi possível carregar os módulos',
  loading: 'Carregando módulos',
  add: (name) => `Adicionar ${name}`,
  browseMore: 'Ver mais',
  title: 'Módulos disponíveis',
}

export const list5PtBr = { labels }
