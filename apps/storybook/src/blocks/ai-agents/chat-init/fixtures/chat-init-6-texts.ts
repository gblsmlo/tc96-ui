import type { ChatInit6Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-6'
import { chatInit5PtBr } from './chat-init-5-texts.ts'

const labels: ChatInit6Labels = {
  ...chatInit5PtBr.labels,
  allStatuses: 'Todos os status',
  readState: 'Leitura',
  status: 'Status',
}

export const chatInit6PtBr = { labels }
