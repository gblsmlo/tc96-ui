import type { CustomerConversation2Labels } from '@tc96/blocks/application/customer-conversation/customer-conversation-2'
import { customerConversation1PtBr } from './customer-conversation-1-texts.ts'

const labels: CustomerConversation2Labels = {
  ...customerConversation1PtBr.labels,
  hideDetails: 'Ocultar detalhes',
  hideList: 'Ocultar conversas',
  showDetails: 'Mostrar detalhes',
  showList: 'Mostrar conversas',
}

export const customerConversation2PtBr = {
  ...customerConversation1PtBr,
  labels,
}
