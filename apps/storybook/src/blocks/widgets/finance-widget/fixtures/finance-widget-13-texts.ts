import { defaultFinanceWidget13Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-13/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget13PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget13Labels, {
      'Could not load the goal': 'Não foi possível carregar a meta',
      'It fits in the {free} usually free in a month.':
        'Cabe nos {free} que costumam sobrar por mês.',
      'It is {amount} above the {free} usually free in a month.':
        'Passa em {amount} do que costuma sobrar por mês, {free}.',
      'Keep this plan': 'Guardar assim',
      'Loading the goal': 'Carregando a meta',
      'Months until then': 'Meses até lá',
      'a month, to be ready in {month}': 'por mês, para {month}',
      '{saved} of {target} put aside': '{saved} guardados de {target}',
    }),
    ...widgetLoadLabels,
  },
}
