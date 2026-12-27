import type { ChatInit1Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-1'
import { chatComposerPtBr } from './chat-composer-texts.ts'
import { chatHistoryPtBr } from './chat-history-texts.ts'

const labels: ChatInit1Labels = {
  ...chatComposerPtBr,
  ...chatHistoryPtBr,
  greeting: 'Por onde começamos, Marina?',
  recent: 'Continue de onde parou',
  suggestions: 'Experimente',
}

export const chatInit1PtBr = { labels }
