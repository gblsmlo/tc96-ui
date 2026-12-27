import { ptBR } from '@daypicker/react/locale'
import {
  type CustomerConversation1Labels,
  customerConversation1Schema,
} from '@tc96/blocks/application/customer-conversation/customer-conversation-1'
import { ptBRVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { toPtBr } from '../../../../config/translate.ts'
import { ptBRPropertyLabels } from '../../../../patterns/properties/properties-labels.ts'
import { recordPreviewLabels } from '../../../records/record-preview/fixtures/record-preview-texts.ts'
import { recordGroupLabels } from '../../../records/shared/record-group-texts.ts'
import { recordPropertiesDisplayLabels } from '../../../records/shared/record-properties-texts.ts'

const labels: CustomerConversation1Labels = {
  clearFilters: ptBRVocabularyLabels.viewSettings.clearFilters,
  closed: ptBRVocabularyLabels.state.closed,
  closeList: 'Fechar conversas',
  delivery: {
    delivered: 'Entregue',
    failed: 'Não enviada',
    read: 'Lida',
    sending: 'Enviando',
    sent: 'Enviada',
  },
  details: 'Detalhes',
  errorDescription: 'Verifique a conexão e tente de novo.',
  filter: 'Filtrar e ordenar',
  filterBy: ptBRVocabularyLabels.viewSettings.filters,
  jump: 'Mensagens recentes',
  listEmptyDescription: 'As conversas dos seus canais aparecem aqui.',
  listEmptyTitle: 'Nenhuma conversa',
  listErrorTitle: 'Não foi possível carregar as conversas',
  listLoading: 'Carregando conversas',
  mode: 'Quem lê',
  modes: { note: 'Nota privada', reply: 'Responder' },
  moreActions: 'Mais ações',
  moreTags: (tags) => `e ${tags.join(', ')}`,
  noMessagesDescription: 'Escreva a primeira abaixo.',
  noMessagesTitle: 'Nenhuma mensagem ainda',
  notePlaceholder: 'Escreva uma nota que só a equipe vê',
  noteSend: 'Adicionar nota',
  reopen: 'Reabrir',
  replyPlaceholder: 'Escreva uma resposta para o cliente',
  replySend: 'Enviar',
  resizeDetails: 'Mudar a largura dos detalhes',
  resizeList: 'Mudar a largura das conversas',
  resolve: 'Resolver',
  retry: 'Tentar novamente',
  selectDescription: 'Escolha uma na lista para ler e responder.',
  selectTitle: 'Nenhuma conversa aberta',
  sentByTeam: 'Resposta:',
  sort: ptBRVocabularyLabels.viewSettings.sortBy,
  thread: (contact) => `Mensagens com ${contact}`,
  threadErrorTitle: 'Não foi possível carregar a conversa',
  threadLoading: 'Carregando conversa',
  title: 'Conversas',
  unread: (count) =>
    count === 1 ? '1 mensagem não lida' : `${count} mensagens não lidas`,
  view: 'Conversas de quem',
  views: { all: 'Todas', mine: 'Minhas', unassigned: 'Sem agente' },
}

export const customerConversation1PtBr = {
  calendarLocale: ptBR,
  detailsDisplayLabels: {
    ...ptBRPropertyLabels,
    ...recordPropertiesDisplayLabels,
  },
  detailsGroupLabels: recordGroupLabels,
  detailsLabels: recordPreviewLabels,
  labels,
  locale: 'pt-BR',
  schema: toPtBr(customerConversation1Schema, {
    Conversation: 'Conversa',
    Email: 'E-mail',
    History: 'Histórico',
    'No previous conversations': 'Nenhuma conversa anterior',
    Phone: 'Telefone',
    'Previous conversations': 'Conversas anteriores',
    Team: 'Equipe',
  }),
  timeZone: 'America/Sao_Paulo',
}
