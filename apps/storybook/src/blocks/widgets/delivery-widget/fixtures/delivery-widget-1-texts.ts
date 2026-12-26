import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { DeliveryWidget1Labels } from '@tc96/blocks/widgets/delivery-widget/delivery-widget-1/types'

const labels: DeliveryWidget1Labels = {
  ...widgetLoadLabels,
  address: 'Endereço',
  duration: 'Tempo de entrega',
  errorTitle: 'Não foi possível carregar a entrega',
  loading: 'Carregando entrega',
  more: 'Mais ações da entrega',
  notes: 'Observações da entrega',
  title: 'Detalhes da entrega',
  tracking: 'Rastreio',
}

export const deliveryWidget1PtBr = { labels }
