import type { ProductivityWidget4Labels } from '@tc96/blocks/application/productivity/widget/productivity-widget-4'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: ProductivityWidget4Labels = {
  ...widgetLoadLabels,
  copy: 'Copiar link',
  join: 'Entrar na reunião',
  errorTitle: 'Não foi possível carregar o evento',
  loading: 'Carregando o evento',
}

export const productivityWidget4PtBr = { labels }
