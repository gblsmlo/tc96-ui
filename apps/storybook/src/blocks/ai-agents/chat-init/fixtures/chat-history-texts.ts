import type { ChatInit4Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-4'

export const chatHistoryPtBr: Pick<
  ChatInit4Labels,
  | 'conversationActions'
  | 'errorTitle'
  | 'loading'
  | 'retry'
  | 'showLess'
  | 'showMore'
> = {
  conversationActions: (title) => `Ações de ${title}`,
  errorTitle: 'Não foi possível carregar as suas conversas',
  loading: 'Carregando conversas',
  retry: 'Tentar novamente',
  showLess: 'Ver menos',
  showMore: 'Ver mais',
}
