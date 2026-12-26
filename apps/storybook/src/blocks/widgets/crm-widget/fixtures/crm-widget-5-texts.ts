import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { CrmWidget5Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-5/types'

const labels: CrmWidget5Labels = {
  ...widgetLoadLabels,
  action: 'Enviar proposta',
  errorTitle: 'Não foi possível carregar o contato',
  items: 'Negócios',
  loading: 'Carregando contato',
  stats: 'Resumo',
}

export const crmWidget5PtBr = { labels }
