import {
  defaultChatActivitiesLabels,
  defaultChatStartLabels,
} from '../shared/labels'
import type { ChatInit7Labels } from './types'

export const defaultChatInit7Labels: ChatInit7Labels = {
  ...defaultChatStartLabels,
  ...defaultChatActivitiesLabels,
  actions: 'Actions',
  addDeadlines: 'Add to chat',
  allStatuses: 'All statuses',
  deadlinesAdded: 'Added to chat',
  deadlinesErrorTitle: 'Could not load the deadlines of today',
  deadlinesTitle: (count) =>
    count === 1
      ? '1 deadline expires today'
      : `${count} deadlines expire today`,
  readState: 'Read state',
  status: 'Status',
  viewDeadlines: 'View deadlines',
}
