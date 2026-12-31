import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'
import type { CustomerConversation2Labels } from '@tc96/blocks/application/customer-conversation/customer-conversation-2'
import type { CustomerConversation1Labels } from '@tc96/blocks/application/customer-conversation/customer-conversation-1'

export const customerConversation1Texts = {
  tabs: {
    contact: {
      label: 'Contato',
      sections: {
        contact: {
          group: {
            fields: {
              email: {
                label: vocabulary.property.email,
              },
              phone: {
                label: vocabulary.property.phone,
              },
              company: {
                label: vocabulary.property.company,
              },
              location: {
                label: vocabulary.property.location,
              },
            },
            title: 'Contato',
          },
        },
        conversation: {
          group: {
            fields: {
              owner: {
                label: vocabulary.property.owner,
                placeholder: 'Sem responsável',
              },
              team: {
                label: vocabulary.property.team,
              },
              priority: {
                label: vocabulary.property.priority,
                options: {
                  urgent: {
                    label: vocabulary.priority.urgent,
                  },
                  high: {
                    label: vocabulary.priority.high,
                  },
                  medium: {
                    label: vocabulary.priority.medium,
                  },
                  low: {
                    label: vocabulary.priority.low,
                  },
                },
                placeholder: vocabulary.priority.none,
              },
              tags: {
                label: vocabulary.property.tags,
              },
              createdAt: {
                label: vocabulary.property.createdAt,
              },
            },
            title: 'Conversa',
          },
        },
      },
    },
    history: {
      label: 'Histórico',
      sections: {
        history: {
          group: {
            labels: {
              empty: 'Nenhuma conversa anterior',
            },
            title: 'Conversas anteriores',
          },
        },
      },
    },
  },
} satisfies TextTree

export const customerConversation1Labels: CustomerConversation1Labels = {
  clearFilters: vocabulary.viewSettings.clearFilters,
  closed: vocabulary.state.closed,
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
  filterBy: vocabulary.viewSettings.filters,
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
  sort: vocabulary.viewSettings.sortBy,
  thread: (contact) => `Mensagens com ${contact}`,
  threadErrorTitle: 'Não foi possível carregar a conversa',
  threadLoading: 'Carregando conversa',
  title: 'Conversas',
  unread: (count) =>
    count === 1 ? '1 mensagem não lida' : `${count} mensagens não lidas`,
  view: 'Conversas de quem',
  views: { all: 'Todas', mine: 'Minhas', unassigned: 'Sem agente' },
}

export const customerConversation2Labels: CustomerConversation2Labels = {
  ...customerConversation1Labels,
  collapseDetails: 'Recolher detalhes',
  collapseList: 'Recolher conversas',
  expandDetails: 'Expandir detalhes',
  expandList: 'Expandir conversas',
}

export const customerConversation2Texts = customerConversation1Texts
