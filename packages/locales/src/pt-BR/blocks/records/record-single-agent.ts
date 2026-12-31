import type { RecordSingleAgent1Labels } from '@tc96/blocks/records/record-single'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleAgent1Texts = {
  activity: {
    connectors: {
      conversation: {
        label: 'Conversa',
      },
      event: {
        label: 'Evento',
      },
      schedule: {
        label: 'Agendamento',
      },
    },
    connectorStates: {
      running: {
        label: vocabulary.state.running,
      },
      done: {
        label: vocabulary.status.done,
      },
      failed: {
        label: vocabulary.state.failed,
      },
      canceled: {
        label: vocabulary.status.canceled,
      },
    },
    labels: {
      empty: 'Nenhuma execução ainda',
      entryActions: 'Ações',
      filter: 'Filtrar',
      title: 'Execuções recentes',
    },
  },
  groups: {
    apps: {
      labels: {
        add: 'Adicionar aplicativo',
        empty: 'Nenhum aplicativo ainda',
        loading: 'Carregando aplicativos',
      },
      title: 'Aplicativos',
    },
    execution: {
      fields: {
        runtime: {
          label: 'Runtime',
        },
        model: {
          label: 'Modelo',
        },
        concurrency: {
          label: 'Em paralelo',
        },
      },
      labels: {
        loading: 'Carregando execução',
      },
      title: 'Execução',
    },
    mcpServers: {
      labels: {
        add: 'Adicionar servidor MCP',
        empty: 'Nenhum servidor MCP ainda',
        loading: 'Carregando servidores MCP',
      },
      title: 'Servidores MCP',
    },
    skills: {
      labels: {
        add: 'Adicionar skill',
        empty: 'Nenhuma skill ainda',
        loading: 'Carregando skills',
      },
      title: 'Skills',
    },
    starters: {
      labels: {
        empty: 'Nenhuma sugestão de conversa ainda',
        loading: 'Carregando sugestões de conversa',
      },
      title: 'Sugestões de conversa',
    },
  },
  properties: {
    properties: {
      status: {
        label: vocabulary.property.status,
        options: {
          idle: {
            label: vocabulary.state.idle,
          },
          running: {
            label: vocabulary.state.running,
          },
          paused: {
            label: vocabulary.state.paused,
          },
          failed: {
            label: vocabulary.state.failed,
          },
        },
      },
      owner: {
        label: vocabulary.property.owner,
      },
      team: {
        label: vocabulary.property.team,
        placeholder: 'Sem equipe',
      },
      createdAt: {
        label: vocabulary.property.createdAt,
      },
    },
  },
} satisfies TextTree

export const recordSingleAgent1Labels: RecordSingleAgent1Labels = {
  ...recordSingleLabels,
  edit: 'Editar',
  errorTitle: 'Não foi possível carregar o agente',
  loading: 'Carregando agente',
  moreActions: 'Mais ações',
  openRun: 'Abrir execução',
  runStarted: 'iniciou',
  startConversation: 'Iniciar conversa',
}
