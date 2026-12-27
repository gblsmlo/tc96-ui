import type { ChatInit5Labels } from '@tc96/blocks/ai-agents/chat-init/chat-init-5'
import { chatInit3PtBr } from './chat-init-3-texts.ts'

const labels: ChatInit5Labels = {
  ...chatInit3PtBr.labels,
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

export const chatInit5PtBr = { labels }
