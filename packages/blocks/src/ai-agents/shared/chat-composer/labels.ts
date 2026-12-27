import type { ChatComposerLabels } from './types'

export const defaultChatComposerLabels: ChatComposerLabels = {
  attach: 'Attach context',
  chips: 'Attached context',
  connectors: 'Connectors',
  model: 'Model',
  prompt: 'Message to the assistant',
  promptPlaceholder: 'Ask anything',
  removeChip: (label) => `Remove ${label}`,
  send: 'Send',
}
