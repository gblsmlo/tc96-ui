import type { ProductivityWidget3Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-3'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: ProductivityWidget3Labels = {
  ...widgetLoadLabels,
  empty: 'Sem tarefas',
  trend: { down: 'Queda', flat: 'Sem variação', up: 'Alta' },
  errorTitle: 'Não foi possível carregar o progresso das tarefas',
  loading: 'Carregando o progresso das tarefas',
}

export const productivityWidget3PtBr = { labels }
