import { defaultProjectWidget2Labels } from '@tc96/blocks/widgets/project-widget/project-widget-2/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const projectWidget2PtBr = {
  labels: {
    ...toPtBr(defaultProjectWidget2Labels, {
      'At risk': 'Em risco',
      Blocked: 'Bloqueado',
      'Could not load the milestones': 'Não foi possível carregar os marcos',
      Done: 'Concluído',
      'Loading the milestones': 'Carregando os marcos',
      'No milestones yet': 'Nenhum marco ainda',
      'On track': 'No prazo',
      'Waiting for {owner}': 'À espera de {owner}',
      '{count} day': '{count} dia',
      '{count} days': '{count} dias',
    }),
    ...widgetLoadLabels,
  },
}
