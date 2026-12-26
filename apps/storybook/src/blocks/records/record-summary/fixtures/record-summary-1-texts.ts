import { widgetLoadLabels } from '../../../widgets/shared/widget-load-labels-texts.ts'
import type { RecordSummary1Labels } from '@tc96/blocks/records/record-summary/record-summary-1/types'

const labels: RecordSummary1Labels = {
  ...widgetLoadLabels,
  empty: 'Nenhum detalhe ainda',
  errorTitle: 'Não foi possível carregar os detalhes',
  loading: 'Carregando detalhes',
  title: 'Detalhes',
}

export const recordSummary1PtBr = { labels }
