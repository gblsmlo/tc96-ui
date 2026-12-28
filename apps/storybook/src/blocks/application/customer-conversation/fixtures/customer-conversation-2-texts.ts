import type { CustomerConversation2Labels } from '@tc96/blocks/application/customer-conversation/customer-conversation-2'
import { customerConversation1PtBr } from './customer-conversation-1-texts.ts'

const labels: CustomerConversation2Labels = {
  ...customerConversation1PtBr.labels,
  collapseDetails: 'Recolher detalhes',
  collapseList: 'Recolher conversas',
  expandDetails: 'Expandir detalhes',
  expandList: 'Expandir conversas',
}

export const customerConversation2PtBr = {
  ...customerConversation1PtBr,
  labels,
}
