import type { ChatInit4Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-4'
import type { ChatInit1Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-1'
import type { ChatInit2Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-2'
import type { ChatInit3Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-3'
import type { ChatInit5Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-5'
import type { ChatInit6Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-6'

const composerLabels = {
  attach: 'Anexar contexto',
  chips: 'Contexto anexado',
  connectors: 'Conectores',
  model: 'Modelo',
  prompt: 'Mensagem para o assistente',
  promptPlaceholder: 'Pergunte qualquer coisa',
  removeChip: (label: string) => `Remover ${label}`,
  send: 'Enviar',
}

const historyLabels: Pick<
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

export const chatInit1Labels: ChatInit1Labels = {
  ...composerLabels,
  ...historyLabels,
  greeting: 'Por onde começamos?',
  recent: 'Continue de onde parou',
  suggestions: 'Experimente',
}

export const chatInit2Labels: ChatInit2Labels = {
  ...composerLabels,
  attach: 'Adicionar arquivos e conectores',
  title: 'O que vamos resolver hoje?',
}

export const chatInit3Labels: ChatInit3Labels = {
  ...chatInit2Labels,
  actions: 'Ações da plataforma',
}

export const chatInit4Labels: ChatInit4Labels = {
  ...chatInit3Labels,
  ...historyLabels,
  history: 'Conversas recentes',
}

export const chatInit5Labels: ChatInit5Labels = {
  ...chatInit3Labels,
  activities: 'Atividades',
  activityActions: (title) => `Ações de ${title}`,
  allReadStates: 'Lidas e não lidas',
  allStatuses: 'Todos os status',
  allTypes: 'Todos os tipos',
  clearFilters: 'Limpar filtros',
  errorTitle: 'Não foi possível carregar as suas atividades',
  filter: 'Filtrar atividades',
  loading: 'Carregando atividades',
  markRead: 'Marcar como lida',
  markUnread: 'Marcar como não lida',
  noMatches: 'Nenhuma atividade com esses filtros',
  read: 'Lida',
  readState: 'Leitura',
  retry: 'Tentar novamente',
  showLess: 'Ver menos',
  showMore: 'Ver mais',
  status: 'Status',
  type: 'Tipo',
  unread: 'Não lida',
}

export const chatInit6Labels: ChatInit6Labels = {
  ...chatInit5Labels,
  addDeadlines: 'Adicionar ao chat',
  deadlinesAdded: 'Adicionados',
  deadlinesErrorTitle: 'Não foi possível carregar os prazos de hoje',
  deadlinesTitle: (count) =>
    count === 1 ? '1 prazo vence hoje' : `${count} prazos vencem hoje`,
  viewDeadlines: 'Ver prazos',
}
