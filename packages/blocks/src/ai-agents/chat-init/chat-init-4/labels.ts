import {
  defaultChatHistoryLabels,
  defaultChatStartLabels,
} from '../shared/labels'
import type { ChatInit4Labels } from './types'

export const defaultChatInit4Labels: ChatInit4Labels = {
  ...defaultChatStartLabels,
  ...defaultChatHistoryLabels,
  actions: 'Actions',
  history: 'Recent conversations',
}
