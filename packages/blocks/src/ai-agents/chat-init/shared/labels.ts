import type { ChatActivitiesLabels } from './chat-activities-types'
import { defaultChatComposerLabels } from '../../shared/chat-composer/labels'
import type { ChatHistoryLabels, ChatStartLabels } from './types'

export const defaultChatStartLabels: ChatStartLabels = {
  ...defaultChatComposerLabels,
  attach: 'Add files and connectors',
  title: 'What are we working on today?',
}

export const defaultChatHistoryLabels: ChatHistoryLabels = {
  conversationActions: (title) => `Actions for ${title}`,
  errorTitle: 'Could not load your conversations',
  loading: 'Loading conversations',
  retry: 'Try again',
  showLess: 'See less',
  showMore: 'See more',
}

export const defaultChatActivitiesLabels: ChatActivitiesLabels = {
  activities: 'Activity',
  activityActions: (title) => `Actions for ${title}`,
  allReadStates: 'Read and unread',
  allStatuses: 'All statuses',
  allTypes: 'All types',
  clearFilters: 'Clear filters',
  errorTitle: 'Could not load your activity',
  filter: 'Filter activity',
  loading: 'Loading activity',
  markRead: 'Mark as read',
  markUnread: 'Mark as unread',
  noMatches: 'No activity matches the filters',
  read: 'Read',
  readState: 'Read state',
  retry: 'Try again',
  showLess: 'See less',
  showMore: 'See more',
  status: 'Status',
  type: 'Type',
  unread: 'Unread',
}
