import { defaultFinanceWidget12Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-12/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget12PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget12Labels, {
      'Could not load the month': 'Não foi possível carregar o mês',
      'Loading the month': 'Carregando o mês',
      'Nothing in this month yet': 'Nada neste mês ainda',
    }),
    ...widgetLoadLabels,
  },
}
