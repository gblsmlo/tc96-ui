import type { CrmWidget9Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-9'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: CrmWidget9Labels = {
  ...widgetLoadLabels,
  advance: (stage) => `Avançar para ${stage}`,
  empty: 'Sem etapa neste funil',
  errorTitle: 'Não foi possível carregar o andamento',
  loading: 'Carregando o andamento',
  lost: 'Perdida',
  position: (index, total) => `Etapa ${index} de ${total}`,
  stages: 'Etapas',
  win: 'Marcar como ganha',
  won: 'Ganha',
}

export const crmWidget9PtBr = { labels }
