import { propertyLabels, viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import { defaultDataPriorityLabels } from '../shared/properties/data-priority'
import {
  defaultTableLoadLabels,
  defaultTableViewLabels,
} from '../shared/table/labels'
import type {
  SupportTicketsLabels,
  SupportTicketsLabelsOverride,
} from './types'

export const defaultSupportTicketsLabels: SupportTicketsLabels = {
  ...defaultTableLoadLabels,
  ...defaultTableViewLabels,
  allQueues: 'Todas as filas',
  allStatuses: 'Todos os status',
  assignOwner: 'Atribuir responsável',
  clearFilters: viewSettingsLabels.clearFilters,
  clearSelection: 'Limpar seleção',
  columns: {
    actions: 'Ações',
    priority: propertyLabels.priority,
    queue: 'Fila',
    requester: 'Solicitante',
    sla: 'SLA',
    status: propertyLabels.status,
    ticket: 'Chamado',
  },
  columnsMenu: viewSettingsLabels.columns,
  create: 'Novo chamado',
  clearSort: 'Limpar ordenação',
  densities: {
    compact: 'Compacta',
    'extra-tall': 'Extra alta',
    medium: 'Média',
    short: 'Padrão',
    tall: 'Alta',
  },
  density: 'Altura das linhas',
  filterCount: (label, count) => `${label} (${count})`,
  sortOption: (column, direction) =>
    `${column}: ${direction === 'asc' ? 'crescente' : 'decrescente'}`,
  display: viewSettingsLabels.display,
  empty: 'Nenhum chamado para exibir.',
  errorTitle: 'Não foi possível carregar os chamados',
  export: 'Exportar CSV',
  filters: viewSettingsLabels.filters,
  loading: 'Carregando chamados',
  newStatus: 'Novo status',
  owner: propertyLabels.owner,
  priorities: defaultDataPriorityLabels,
  queue: 'Fila',
  queues: {
    authentication: 'Autenticação',
    billing: 'Faturamento',
    integrations: 'Integrações',
    platform: 'Plataforma',
  },
  rowActionsFor: (ticket) => `Ações de ${ticket}`,
  rowsPerPage: 'Linhas por página',
  saveView: 'Salvar visão',
  search: 'Buscar chamados',
  selectAll: 'Selecionar todos os chamados da página',
  selectedCount: (count) =>
    count === 1 ? '1 chamado selecionado' : `${count} chamados selecionados`,
  selectionActions: 'Ações dos chamados selecionados',
  selectTicket: (ticket) => `Selecionar ${ticket}`,
  sortBy: viewSettingsLabels.sortBy,
  status: propertyLabels.status,
  statuses: {
    open: 'Aberto',
    pending: 'Pendente',
    resolved: 'Resolvido',
  },
  summary: (visible, unassigned, nearSla) =>
    `${visible} visíveis · ${unassigned} sem responsável · ${nearSla} perto do SLA`,
  title: 'Fila de suporte',
  toolbar: 'Controles da fila de suporte',
  updateStatus: 'Atualizar status',
}

export function resolveSupportTicketsLabels(
  labels: SupportTicketsLabelsOverride | undefined,
): SupportTicketsLabels {
  return {
    ...defaultSupportTicketsLabels,
    ...labels,
    columns: { ...defaultSupportTicketsLabels.columns, ...labels?.columns },
    densities: {
      ...defaultSupportTicketsLabels.densities,
      ...labels?.densities,
    },
    priorities: {
      ...defaultSupportTicketsLabels.priorities,
      ...labels?.priorities,
    },
    queues: { ...defaultSupportTicketsLabels.queues, ...labels?.queues },
    statuses: { ...defaultSupportTicketsLabels.statuses, ...labels?.statuses },
  }
}
