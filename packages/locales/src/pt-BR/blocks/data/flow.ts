import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const flow1Texts = {
  labels: {
    columns: {
      request: 'Requisição',
      service: 'Serviço',
      status: vocabulary.property.status,
      answer: 'Resposta',
      attempts: 'Tentativas',
      duration: 'Duração',
      sent: 'Data',
    },
    sorts: {
      sent: 'Data',
      service: 'Serviço',
      duration: 'Duração',
    },
    filters: {
      status: vocabulary.property.status,
      service: 'Serviço',
    },
    options: {
      status: {
        'not-sent': 'Não enviada',
        'no-answer': 'Sem resposta',
        refused: 'Recusada',
        'format-changed': 'Formato diferente',
        done: 'Concluída',
      },
    },
    anyValue: {
      status: 'Todos',
      service: 'Todos',
    },
    actions: {
      open: 'Abrir',
      resend: 'Reenviar',
    },
    views: {
      all: 'Todas',
      problem: 'Com problema',
    },
  },
  texts: {
    empty: 'Nenhuma requisição para mostrar.',
    emptyFiltered: 'Nenhuma requisição corresponde aos filtros.',
    errorTitle: 'Não foi possível carregar as requisições',
    loading: 'Carregando requisições',
    noDuration: 'Sem duração',
    openRecord: 'Abrir {label}',
    pagination: 'Paginação das requisições',
    selectAll: 'Selecionar todas as requisições',
    selectRecord: 'Selecionar {label}',
    selectedCount: {
      one: '{count} selecionada',
      other: '{count} selecionadas',
    },
    selectionActions: 'Ações das requisições selecionadas',
    title: 'Requisições',
    toolbar: 'Controles das requisições',
    viewList: 'Situação das requisições',
  },
} satisfies TextTree
