import { defaultFinanceWidget18Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-18/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget18PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget18Labels, {
      'Could not load the days': 'Não foi possível carregar os dias',
      'Days of the month': 'Dias do mês',
      'Loading the days': 'Carregando os dias',
      Net: 'Resultado',
      'Next month': 'Próximo mês',
      'No movements in this month': 'Nenhuma movimentação neste mês',
      'Previous month': 'Mês anterior',
    }),
    ...widgetLoadLabels,
  },
}
