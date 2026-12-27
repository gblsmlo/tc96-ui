import {
  defaultChatActivitiesLabels,
  defaultChatStartLabels,
} from '../shared/labels'
import type { ChatInit6Labels } from './types'

export const defaultChatInit6Labels: ChatInit6Labels = {
  ...defaultChatStartLabels,
  ...defaultChatActivitiesLabels,
  actions: 'Actions',
  addDeadlines: 'Add to chat',
  deadlinesAdded: 'Added to chat',
  deadlinesErrorTitle: 'Could not load the deadlines of today',
  deadlinesTitle: (count) =>
    count === 1
      ? '1 deadline expires today'
      : `${count} deadlines expire today`,
  viewDeadlines: 'View deadlines',
}
