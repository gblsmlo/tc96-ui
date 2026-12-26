import type { CrmWidget3Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-3'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: CrmWidget3Labels = {
  ...widgetLoadLabels,
  empty: 'Sem negócios',
  owner: 'Responsável',
  errorTitle: 'Não foi possível carregar os negócios',
  loading: 'Carregando os negócios',
}

export const crmWidget3PtBr = { labels }
