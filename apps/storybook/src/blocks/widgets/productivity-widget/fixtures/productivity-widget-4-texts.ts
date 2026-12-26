import type { ProductivityWidget4Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-4'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: ProductivityWidget4Labels = {
  ...widgetLoadLabels,
  copy: 'Copiar link',
  join: 'Entrar na reunião',
  errorTitle: 'Não foi possível carregar o evento',
  loading: 'Carregando o evento',
}

export const productivityWidget4PtBr = { labels }
