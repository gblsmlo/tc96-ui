import type { ConversationLabels } from '../shared/types'
import type { CustomerConversation2Labels } from './types'

export const defaultCustomerConversation2Labels: Omit<
  CustomerConversation2Labels,
  keyof ConversationLabels
> = {
  hideDetails: 'Hide details',
  hideList: 'Hide conversations',
  showDetails: 'Show details',
  showList: 'Show conversations',
}
