import { defaultFinanceWidget19Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-19/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget19PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget19Labels, {
      Categories: 'Categorias',
      'Could not load the bills': 'Não foi possível carregar as contas',
      'Loading the bills': 'Carregando as contas',
      'Next month': 'Próximo mês',
      'No bills in this month': 'Nenhuma conta neste mês',
      'Previous month': 'Mês anterior',
      Total: 'Total',
    }),
    ...widgetLoadLabels,
  },
}
