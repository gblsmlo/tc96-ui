import { cardLoadLabels } from './shared.ts'
import type { Card3Labels } from '@tc96/blocks/application/card/card-3/types'

const labels: Card3Labels = {
  ...cardLoadLabels,
  errorTitle: 'Não foi possível carregar o perfil',
  loading: 'Carregando perfil',
  title: 'Perfil',
  follow: 'Seguir',
  message: 'Mensagem',
  stats: 'Números',
}

export const card3PtBr = { labels }
