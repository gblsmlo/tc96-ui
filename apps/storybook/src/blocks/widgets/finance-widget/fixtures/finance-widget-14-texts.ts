import { defaultFinanceWidget14Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-14/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget14PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget14Labels, {
      'Could not load the settlement': 'Não foi possível carregar o acerto',
      'Everyone is even': 'Ninguém deve nada',
      'Loading the settlement': 'Carregando o acerto',
      'Mark as settled': 'Marcar como acertado',
      'Nobody shares expenses yet': 'Ninguém divide gastos ainda',
      'Paid {paid} of {share}': 'Pagou {paid} de {share}',
      '{from} pays {to}': '{from} passa para {to}',
    }),
    ...widgetLoadLabels,
  },
}
