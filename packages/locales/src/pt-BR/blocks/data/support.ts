import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const support1Texts = {
  labels: {
    columns: {
      ticket: 'Chamado',
      requester: 'Solicitante',
      queue: 'Fila',
      priority: vocabulary.property.priority,
      sla: 'SLA',
      status: vocabulary.property.status,
    },
    sorts: {
      ticket: 'Chamado',
      requester: 'Solicitante',
      queue: 'Fila',
      priority: vocabulary.property.priority,
      sla: 'SLA',
      status: vocabulary.property.status,
    },
    filters: {
      queue: 'Fila',
      status: vocabulary.property.status,
    },
    options: {
      queue: {
        authentication: 'Autenticação',
        billing: 'Faturamento',
        integrations: 'Integrações',
        platform: 'Plataforma',
      },
      status: {
        open: 'Aberto',
        pending: vocabulary.state.pending,
        resolved: 'Resolvido',
      },
    },
    anyValue: {
      queue: 'Todas as filas',
      status: 'Todos os status',
    },
    actions: {
      assignOwner: 'Atribuir responsável',
      status: 'Atualizar status',
    },
  },
  texts: {
    create: 'Novo chamado',
    densities: {
      comfortable: 'Confortável',
      compact: 'Compacta',
      medium: 'Padrão',
    },
    density: 'Altura das linhas',
    empty: 'Nenhum chamado para exibir.',
    emptyFiltered: 'Nenhum chamado para exibir.',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar os chamados',
    export: 'Exportar CSV',
    loading: 'Carregando chamados',
    pagination: 'Paginação da tabela',
    priorities: {
      low: vocabulary.priority.low,
      medium: vocabulary.priority.medium,
      high: vocabulary.priority.high,
      urgent: vocabulary.priority.urgent,
    },
    retry: 'Tentar novamente',
    savePreference: 'Salvar visão',
    savedViews: {
      create: 'Criar visualização',
      empty: 'Nenhuma visualização encontrada',
      savedViews: 'Visualizações',
      search: 'Buscar visualizações',
      searchPlaceholder: 'Buscar visualizações...',
    },
    search: 'Buscar chamados',
    selectAll: 'Selecionar todos os chamados da página',
    selectedCount: {
      one: '{count} chamado selecionado',
      other: '{count} chamados selecionados',
    },
    selectionActions: 'Ações dos chamados selecionados',
    title: 'Fila de suporte',
    toolbar: 'Controles da fila de suporte',
    viewList: 'Selecionar visualização',
  },
} satisfies TextTree

export const support2Texts = {
  labels: {
    columns: {
      rank: '#',
      rule: 'Regra',
      scope: 'Escopo',
      condition: 'Quando',
      effect: 'Então',
      matches: 'Correspondências',
      enabled: 'Ativa',
    },
  },
  texts: {
    empty: 'Nenhuma regra de roteamento.',
    emptyFiltered: 'Nenhuma regra de roteamento.',
    enabledFor: 'Ativar a regra {label}',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar as regras',
    loading: 'Carregando regras',
    matchesIn: '{matches} correspondências nos últimos 7 dias',
    pagination: 'Paginação das regras de roteamento',
    period: '7d',
    reorder: {
      cancel: 'Movimento da regra {label} cancelado.',
      column: 'Reordenar',
      drop: 'Regra {label} solta na posição {position} de {total}.',
      handle: 'Arrastar para reordenar a regra {label}',
      instructions:
        'Pressione espaço para pegar a regra, use as setas para mover, espaço para soltar e Esc para cancelar.',
      over: 'Regra {label} sobre a posição {position} de {total}.',
      start: 'Regra {label} pega na posição {position} de {total}.',
    },
    resetOrder: 'Restaurar ordem',
    retry: 'Tentar novamente',
    title: 'Regras de roteamento',
    toolbar: 'Controles das regras de roteamento',
  },
} satisfies TextTree
