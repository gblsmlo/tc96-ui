import type { ConversationLabels } from '../shared/types'
import type { CustomerConversation2Labels } from './types'

export const defaultCustomerConversation2Labels: Omit<
  CustomerConversation2Labels,
  keyof ConversationLabels
> = {
  collapseDetails: 'Collapse details',
  collapseList: 'Collapse conversations',
  expandDetails: 'Expand details',
  expandList: 'Expand conversations',
}
