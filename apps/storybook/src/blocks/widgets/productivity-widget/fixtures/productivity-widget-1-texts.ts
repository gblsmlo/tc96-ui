import type { ProductivityWidget1Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-1'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: ProductivityWidget1Labels = {
  ...widgetLoadLabels,
  empty: 'Sem eventos',
  list: 'Eventos do dia',
  errorTitle: 'Não foi possível carregar a agenda',
  loading: 'Carregando a agenda',
}

export const productivityWidget1PtBr = { labels }
