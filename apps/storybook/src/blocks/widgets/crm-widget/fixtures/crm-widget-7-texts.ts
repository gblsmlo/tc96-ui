import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { CrmWidget7Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-7/types'

const labels: CrmWidget7Labels = {
  ...widgetLoadLabels,
  action: 'Enviar proposta',
  errorTitle: 'Não foi possível carregar o contato',
  items: 'Negócios',
  loading: 'Carregando contato',
  more: 'Mais ações do contato',
  stats: 'Resumo',
}

export const crmWidget7PtBr = { labels }
