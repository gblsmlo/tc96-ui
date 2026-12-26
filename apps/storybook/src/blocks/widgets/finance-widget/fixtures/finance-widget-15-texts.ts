import { defaultFinanceWidget15Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-15/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget15PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget15Labels, {
      Approve: 'Liberar',
      'Could not load the allowances': 'Não foi possível carregar as mesadas',
      'Loading the allowances': 'Carregando as mesadas',
      'Nobody has an allowance yet': 'Ninguém tem mesada ainda',
      'Not now': 'Agora não',
      'of {total}': 'de {total}',
      '{name} asked for {amount}': '{name} pediu {amount}',
    }),
    ...widgetLoadLabels,
  },
}
