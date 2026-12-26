import type { ProductivityWidget2Labels } from '@tc96/blocks/widgets/productivity-widget/productivity-widget-2'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: ProductivityWidget2Labels = {
  ...widgetLoadLabels,
  people: 'Pessoas do projeto',
  progress: 'Progresso',
  subtasks: 'Subtarefas',
  errorTitle: 'Não foi possível carregar o projeto',
  loading: 'Carregando o projeto',
}

export const productivityWidget2PtBr = { labels }
