import {
  defaultChatActivitiesLabels,
  defaultChatStartLabels,
} from '../shared/labels'
import type { ChatInit6Labels } from './types'

export const defaultChatInit6Labels: ChatInit6Labels = {
  ...defaultChatStartLabels,
  ...defaultChatActivitiesLabels,
  actions: 'Actions',
  allStatuses: 'All statuses',
  readState: 'Read state',
  status: 'Status',
}
