import type { ChatInit4Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-4'
import { chatInit3PtBr } from './chat-init-3-texts.ts'
import { chatHistoryPtBr } from './chat-history-texts.ts'

const labels: ChatInit4Labels = {
  ...chatInit3PtBr.labels,
  ...chatHistoryPtBr,
  history: 'Conversas recentes',
}

export const chatInit4PtBr = { labels }
