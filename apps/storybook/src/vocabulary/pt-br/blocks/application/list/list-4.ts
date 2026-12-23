import { listLoadLabels } from './shared.ts'
import type { List4Labels } from '@tc96/blocks/application/list/list-4/types'

const labels: List4Labels = {
  ...listLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações',
  loading: 'Carregando integrações',
  connect: 'Conectar',
  connectTo: (name) => `Conectar ${name}`,
  connected: 'Conectado',
  emptyDescription: 'Nenhuma integração disponível no momento.',
  emptyTitle: 'Sem integrações',
  title: 'Integrações',
}

export const list4PtBr = { labels }
