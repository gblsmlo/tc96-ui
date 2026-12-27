import type { ChatInit2Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-2'
import { chatComposerPtBr } from './chat-composer-texts.ts'

const labels: ChatInit2Labels = {
  ...chatComposerPtBr,
  attach: 'Adicionar arquivos e conectores',
  title: 'Oi, Marina. O que vamos resolver hoje?',
}

export const chatInit2PtBr = { labels }
