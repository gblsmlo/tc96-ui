import { defaultProjectWidget1Labels } from '@tc96/blocks/widgets/project-widget/project-widget-1/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const projectWidget1PtBr = {
  labels: {
    ...toPtBr(defaultProjectWidget1Labels, {
      'At risk': 'Em risco',
      'Could not load the update': 'Não foi possível carregar a atualização',
      'Decision needed': 'Decisão necessária',
      'Loading the update': 'Carregando a atualização',
      'No update yet': 'Nenhuma atualização ainda',
      'Off track': 'Fora do prazo',
      'On track': 'No prazo',
      'Out of date': 'Desatualizada',
      'The tasks point to {health}: {reason}':
        'As tarefas indicam {health}: {reason}',
    }),
    ...widgetLoadLabels,
  },
}
