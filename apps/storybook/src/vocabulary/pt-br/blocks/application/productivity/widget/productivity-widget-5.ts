import type { ProductivityWidget5Labels } from '@tc96/blocks/application/productivity/widget/productivity-widget-5'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: ProductivityWidget5Labels = {
  ...widgetLoadLabels,
  empty: 'Sem relógios',
  title: 'Relógios',
  errorTitle: 'Não foi possível carregar os relógios',
  loading: 'Carregando os relógios',
}

export const productivityWidget5PtBr = { labels }
