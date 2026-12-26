import type { CrmWidget4Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-4'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: CrmWidget4Labels = {
  ...widgetLoadLabels,
  count: (count) => (count === 1 ? '1 negócio' : `${count} negócios`),
  empty: 'Sem etapas',
  total: 'Total no funil',
  errorTitle: 'Não foi possível carregar o funil',
  loading: 'Carregando o funil',
}

export const crmWidget4PtBr = { labels }
