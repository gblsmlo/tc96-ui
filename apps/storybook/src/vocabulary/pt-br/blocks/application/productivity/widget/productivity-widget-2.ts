import type { ProductivityWidget2Labels } from '@tc96/blocks/application/productivity/widget/productivity-widget-2'
import { widgetLoadLabels } from '../../widget-load-labels.ts'

const labels: ProductivityWidget2Labels = {
  ...widgetLoadLabels,
  people: 'Pessoas do projeto',
  progress: 'Progresso',
  subtasks: 'Subtarefas',
  errorTitle: 'Não foi possível carregar o projeto',
  loading: 'Carregando o projeto',
}

export const productivityWidget2PtBr = { labels }
