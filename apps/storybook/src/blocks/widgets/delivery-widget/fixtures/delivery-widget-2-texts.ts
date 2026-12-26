import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'
import type { DeliveryWidget2Labels } from '@tc96/blocks/widgets/delivery-widget/delivery-widget-2/types'

const labels: DeliveryWidget2Labels = {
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

export const deliveryWidget2PtBr = { labels }
