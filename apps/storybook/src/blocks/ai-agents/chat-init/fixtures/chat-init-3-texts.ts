import type { ChatInit3Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-3'
import { chatInit2PtBr } from './chat-init-2-texts.ts'

const labels: ChatInit3Labels = {
  ...chatInit2PtBr.labels,
  actions: 'Ações da plataforma',
}

export const chatInit3PtBr = { labels }
