import type { CrmWidget1Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-1'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: CrmWidget1Labels = {
  ...widgetLoadLabels,
  empty: 'Sem atividades',
  errorTitle: 'Não foi possível carregar a atividade',
  loading: 'Carregando a atividade',
}

export const crmWidget1PtBr = { labels }
