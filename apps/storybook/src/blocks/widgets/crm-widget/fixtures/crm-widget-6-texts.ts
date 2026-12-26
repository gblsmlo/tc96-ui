import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { CrmWidget6Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-6/types'

const labels: CrmWidget6Labels = {
  ...widgetLoadLabels,
  action: 'Enviar proposta',
  errorTitle: 'Não foi possível carregar o contato',
  items: 'Negócios',
  loading: 'Carregando contato',
  stats: 'Resumo',
}

export const crmWidget6PtBr = { labels }
