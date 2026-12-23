import { cardLoadLabels } from './shared.ts'
import type { Card2Labels } from '@tc96/blocks/application/card/card-2/types'

const labels: Card2Labels = {
  ...cardLoadLabels,
  errorTitle: 'Não foi possível carregar as integrações',
  loading: 'Carregando integrações',
  connect: 'Conectar',
  connectTo: (name) => `Conectar ${name}`,
  connected: 'Conectado',
  title: 'Integrações',
}

export const card2PtBr = { labels }
