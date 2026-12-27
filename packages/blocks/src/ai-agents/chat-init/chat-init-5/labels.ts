import {
  defaultChatActivitiesLabels,
  defaultChatStartLabels,
} from '../shared/labels'
import type { ChatInit5Labels } from './types'

export const defaultChatInit5Labels: ChatInit5Labels = {
  ...defaultChatStartLabels,
  ...defaultChatActivitiesLabels,
  actions: 'Actions',
}
