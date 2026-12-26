import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { TeamWidget1Labels } from '@tc96/blocks/widgets/team-widget/team-widget-1/types'

const labels: TeamWidget1Labels = {
  ...widgetLoadLabels,
  errorTitle: 'Não foi possível carregar o perfil',
  loading: 'Carregando perfil',
  title: 'Perfil',
  follow: 'Seguir',
  message: 'Mensagem',
  stats: 'Números',
}

export const teamWidget1PtBr = { labels }
