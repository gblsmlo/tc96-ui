import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const agents1Texts = {
  labels: {
    columns: {
      agent: 'Agente',
      status: vocabulary.property.status,
      runtime: 'Runtime',
      model: 'Modelo',
      owner: vocabulary.property.owner,
      team: vocabulary.property.team,
      lastRun: 'Última execução',
      successRate: 'Taxa de sucesso',
    },
    sorts: {
      agent: 'Agente',
      status: vocabulary.property.status,
      owner: vocabulary.property.owner,
      lastRun: 'Última execução',
      successRate: 'Taxa de sucesso',
    },
    filters: {
      status: vocabulary.property.status,
      runtime: 'Runtime',
      owner: vocabulary.property.owner,
      team: vocabulary.property.team,
    },
    options: {
      status: {
        running: vocabulary.state.running,
        idle: vocabulary.state.idle,
        paused: vocabulary.state.paused,
        failed: vocabulary.state.failed,
      },
    },
    anyValue: {
      status: 'Todos',
      runtime: 'Todos',
      owner: 'Todos',
      team: 'Todos',
    },
    actions: {
      pause: 'Pausar',
      archive: 'Arquivar',
    },
  },
  texts: {
    create: 'Novo agente',
    empty: 'Nenhum agente para mostrar.',
    emptyFiltered: 'Nenhum agente com esses filtros.',
    errorTitle: 'Não foi possível carregar os agentes',
    loading: 'Carregando agentes',
    noRuns: 'Nenhuma execução',
    openRecord: 'Abrir agente {label}',
    pagination: 'Paginação da tabela',
    selectAll: 'Selecionar todos os agentes',
    selectedCount: {
      one: '{count} agente selecionado',
      other: '{count} agentes selecionados',
    },
    selectionActions: 'Ações dos agentes selecionados',
    title: 'Todos os agentes',
    toolbar: 'Controles dos agentes',
  },
} satisfies TextTree

export const agents2Texts = {
  labels: {
    columns: {
      agent: 'Agente',
      status: vocabulary.property.status,
      model: 'Modelo',
      lastConversation: 'Última conversa',
    },
    sorts: {
      recent: 'Última conversa',
      name: 'Nome',
    },
    filters: {
      status: vocabulary.property.status,
    },
    options: {
      status: {
        running: vocabulary.state.running,
        idle: vocabulary.state.idle,
        paused: vocabulary.state.paused,
        failed: vocabulary.state.failed,
      },
    },
    anyValue: {
      status: 'Todos',
    },
    views: {
      all: 'Todos',
      created: 'Criados por mim',
      shared: 'Compartilhados comigo',
    },
  },
  texts: {
    createdByMe: 'Criado por mim',
    empty: 'Nenhum agente aqui.',
    emptyFiltered: 'Nenhum agente com esses filtros.',
    errorTitle: 'Não foi possível carregar seus agentes',
    lastConversation: 'Última conversa em {date}',
    loading: 'Carregando seus agentes',
    noConversation: 'Nenhuma conversa',
    openRecord: 'Abrir agente {label}',
    pagination: 'Paginação dos agentes',
    sharedBy: 'Compartilhado por {name}',
    startConversation: 'Iniciar conversa',
    startConversationWith: 'Iniciar conversa com {label}',
    title: 'Meus agentes',
    toolbar: 'Controles dos agentes',
    viewCount: {
      one: '{label}, {count} agente',
      other: '{label}, {count} agentes',
    },
    viewList: 'Visões',
  },
} satisfies TextTree
