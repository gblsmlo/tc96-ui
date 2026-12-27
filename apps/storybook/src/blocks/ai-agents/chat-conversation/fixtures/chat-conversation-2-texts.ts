import type { ChatConversation2Labels } from '@tc96/blocks/ai-agents/chat-conversation/chat-conversation-2/types'
import { chatConversation1PtBr } from './chat-conversation-1-texts.ts'

const labels: ChatConversation2Labels = {
  ...chatConversation1PtBr.labels,
  chatActions: (title) => `Ações de ${title}`,
  chats: 'Conversas',
  chatsErrorTitle: 'Não foi possível carregar as suas conversas',
  chatsLoading: 'Carregando conversas',
  closeChats: 'Fechar conversas',
  groupBy: 'Agrupar por',
  groupByDate: 'Data',
  groupByFolder: 'Pasta',
  groupByNone: 'Nenhum',
  groupByStatus: 'Status',
  groupSettings: (title) => `Opções de grupo de ${title}`,
  newChat: 'Nova conversa',
  noFolder: 'Sem pasta',
  noStatus: 'Sem status',
  older: 'Mais antigas',
  pin: 'Fixar',
  pinned: 'Fixadas',
  today: 'Hoje',
  unpin: 'Desafixar',
  yesterday: 'Ontem',
}

export const chatConversation2PtBr = { labels }
