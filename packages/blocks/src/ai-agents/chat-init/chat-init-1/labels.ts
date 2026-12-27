import { defaultChatComposerLabels } from '../../shared/chat-composer/labels'
import { defaultChatHistoryLabels } from '../shared/labels'
import type { ChatInit1Labels } from './types'

export const defaultChatInit1Labels: ChatInit1Labels = {
  ...defaultChatComposerLabels,
  ...defaultChatHistoryLabels,
  greeting: 'Where do we start?',
  recent: 'Pick up where you left off',
  suggestions: 'Try one of these',
}
