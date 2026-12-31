import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const runtimes1Texts = {
  labels: {
    columns: {
      name: 'Runtime',
      kind: 'Tipo',
      host: 'Host',
      status: vocabulary.property.status,
      version: 'Versão',
      agents: 'Agentes',
      tasks: 'Tarefas em execução',
      heartbeat: 'Último sinal',
    },
    sorts: {
      name: 'Runtime',
      kind: 'Tipo',
      status: vocabulary.property.status,
      tasks: 'Tarefas em execução',
      heartbeat: 'Último sinal',
    },
    filters: {
      status: vocabulary.property.status,
      kind: 'Tipo',
    },
    options: {
      status: {
        online: vocabulary.state.online,
        offline: vocabulary.state.offline,
      },
    },
    anyValue: {
      status: 'Todos',
      kind: 'Todos',
    },
    actions: {
      restart: 'Reiniciar',
      remove: 'Remover',
    },
  },
  texts: {
    agentsOf: 'Agentes em {label}',
    create: 'Adicionar runtime',
    empty: 'Nenhum runtime para mostrar.',
    emptyFiltered: 'Nenhum runtime corresponde aos filtros.',
    errorTitle: 'Não foi possível carregar os runtimes',
    loading: 'Carregando runtimes',
    noAgents: 'Nenhum agente',
    noHeartbeat: 'Nunca',
    pagination: 'Paginação da tabela',
    tasksAtLimit: '{running} de {limit} tarefas em execução, no limite',
    tasksRunning: '{running} de {limit} tarefas em execução',
    title: 'Runtimes',
    toolbar: 'Controles dos runtimes',
  },
} satisfies TextTree
