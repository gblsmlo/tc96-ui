import type { CrmWidget2Labels } from '@tc96/blocks/widgets/crm-widget/crm-widget-2'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

const labels: CrmWidget2Labels = {
  ...widgetLoadLabels,
  activities: 'Atividade recente',
  empty: 'Sem atividades',
  email: 'E-mail',
  phone: 'Ligar',
  whatsapp: 'WhatsApp',
  errorTitle: 'Não foi possível carregar o contato',
  loading: 'Carregando o contato',
}

export const crmWidget2PtBr = { labels }
