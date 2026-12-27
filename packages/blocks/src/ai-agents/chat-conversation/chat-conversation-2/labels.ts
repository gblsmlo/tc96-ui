import { defaultChatThreadLabels } from '../shared/labels'
import type { ChatConversation2Labels } from './types'

export const defaultChatConversation2Labels: ChatConversation2Labels = {
  ...defaultChatThreadLabels,
  chatActions: (title) => `Actions for ${title}`,
  chats: 'Conversations',
  chatsErrorTitle: 'Could not load your conversations',
  chatsLoading: 'Loading conversations',
  closeChats: 'Close conversations',
  groupBy: 'Group by',
  groupByDate: 'Date',
  groupByFolder: 'Folder',
  groupByNone: 'None',
  groupByStatus: 'Status',
  groupSettings: (title) => `Group settings of ${title}`,
  newChat: 'New conversation',
  noFolder: 'No folder',
  noStatus: 'No status',
  older: 'Older',
  pin: 'Pin',
  pinned: 'Pinned',
  today: 'Today',
  unpin: 'Unpin',
  yesterday: 'Yesterday',
}
