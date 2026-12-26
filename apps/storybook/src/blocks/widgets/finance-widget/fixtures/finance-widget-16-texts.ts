import { defaultFinanceWidget16Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-16/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget16PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget16Labels, {
      Category: 'Categoria',
      'Could not load the expenses': 'Não foi possível carregar os gastos',
      'Everything is sorted': 'Tudo organizado',
      'It is mine': 'É meu',
      'It is shared': 'É da casa',
      'Loading the expenses': 'Carregando os gastos',
      '{count} more after this': 'Mais {count} depois deste',
    }),
    ...widgetLoadLabels,
  },
}
