import { defaultFinanceWidget11Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-11/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget11PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget11Labels, {
      'Could not load what is free':
        'Não foi possível carregar o que está livre',
      'Loading what is free': 'Carregando o que está livre',
      'Passed by {amount}': 'Passou {amount}',
      Pay: 'Pagar',
      '{amount} for today, the last day.': '{amount} para hoje, o último dia.',
      '{amount} a day, for {count} days.':
        '{amount} por dia, por {count} dias.',
    }),
    ...widgetLoadLabels,
  },
}
