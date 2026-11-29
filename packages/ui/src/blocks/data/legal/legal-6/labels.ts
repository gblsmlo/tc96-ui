import {
  propertyLabels,
  statusLabels,
  viewSettingsLabels,
} from '@tc96/ui/lib/vocabulary'
import {
  defaultDataCollectionLoadLabels,
  defaultDataCollectionSavedViewLabels,
  defaultDataCollectionToolbarLabels,
} from '../../shared/collection/labels'
import type { Legal6Labels, Legal6LabelsOverride } from './types'

export const defaultLegal6Labels: Legal6Labels = {
  ...defaultDataCollectionLoadLabels,
  allKinds: 'Todos',
  allOwners: 'Todos',
  clearSelection: 'Limpar seleção',
  clearFilters: defaultDataCollectionToolbarLabels.clearFilters,
  clientList: (clients) => clients.join(', '),
  columns: {
    client: 'Cliente',
    daysLeft: 'Faltam',
    deadline: propertyLabels.dueDate,
    decision: 'Decisão',
    fatalDate: 'Data fatal',
    internalDate: 'Data interna',
    owner: propertyLabels.owner,
    status: propertyLabels.status,
  },
  confirm: 'Confirmar',
  create: 'Novo prazo',
  decisionOf: (label) => `Decidir proposta ${label}`,
  display: defaultDataCollectionToolbarLabels.display,
  emptyFiltered: 'Nenhum prazo nesta fila com estes filtros.',
  emptyViews: {
    all: 'Nenhum prazo em andamento.',
    'awaiting-closure': 'Nenhum prazo protocolado aguarda baixa.',
    mine: 'Nenhum prazo na sua fila.',
    overdue: 'Nenhum prazo atrasado.',
    proposed: 'Nenhum prazo proposto aguarda confirmação.',
    today: 'Nenhum prazo vence hoje ou amanhã.',
    unassigned: 'Todo prazo em andamento tem um responsável ativo.',
    week: 'Nenhum prazo vence nos próximos 5 dias úteis.',
  },
  errorTitle: 'Não foi possível carregar os prazos',
  filterCount: defaultDataCollectionToolbarLabels.filterCount,
  filters: defaultDataCollectionToolbarLabels.filters,
  kind: 'Tipo',
  loading: 'Carregando prazos',
  loadMore: 'Carregar mais',
  loadMoreError: 'Não foi possível carregar mais prazos. Tente de novo.',
  noDate: 'Sem data',
  openDeadline: (label, lawsuitTitle) =>
    `Abrir prazo ${label} de ${lawsuitTitle}`,
  owner: propertyLabels.owner,
  reject: 'Rejeitar',
  savedViews: {
    ...defaultDataCollectionSavedViewLabels,
    create: 'Salvar visão atual…',
    savedViews: 'Minhas visões',
  },
  savePreference: viewSettingsLabels.savePreference,
  seeView: (view) => `Ver ${view}`,
  selectAll: 'Selecionar todos os prazos',
  selectDeadline: (label, lawsuitTitle) =>
    `Selecionar prazo ${label} de ${lawsuitTitle}`,
  selectedCount: (count) =>
    `${count} ${count === 1 ? 'selecionado' : 'selecionados'}`,
  selectionActions: 'Ações dos prazos selecionados',
  sort: 'Ordenar',
  sortBy: viewSettingsLabels.sortBy,
  sorts: {
    fatal: 'Data fatal',
    internal: 'Data interna',
  },
  statuses: {
    cancelled: statusLabels.canceled,
    done: statusLabels.done,
    drafting: 'Em elaboração',
    filed: 'Protocolado',
    missed: 'Perdido',
    no_action: 'Sem providência',
    open: 'Aberto',
    proposed: 'Proposto',
  },
  tableLabel: (title, view) => `${title}: ${view}`,
  title: 'Prazos',
  toolbar: 'Controles de prazos',
  unassigned: 'Sem responsável',
  viewCountName: (label, count) =>
    `${label}, ${count} ${count === 1 ? 'prazo' : 'prazos'}`,
  viewList: 'Filas',
  views: {
    all: 'Todos',
    'awaiting-closure': 'Aguardando baixa',
    mine: 'Minha fila',
    overdue: 'Atrasados',
    proposed: 'Propostos',
    today: 'Hoje e amanhã',
    unassigned: 'Sem responsável',
    week: 'Até 5 dias úteis',
  },
}

export function resolveLegal6Labels(
  labels: Legal6LabelsOverride | undefined,
): Legal6Labels {
  return {
    ...defaultLegal6Labels,
    ...labels,
    columns: { ...defaultLegal6Labels.columns, ...labels?.columns },
    emptyViews: { ...defaultLegal6Labels.emptyViews, ...labels?.emptyViews },
    savedViews: { ...defaultLegal6Labels.savedViews, ...labels?.savedViews },
    sorts: { ...defaultLegal6Labels.sorts, ...labels?.sorts },
    statuses: { ...defaultLegal6Labels.statuses, ...labels?.statuses },
    views: { ...defaultLegal6Labels.views, ...labels?.views },
  }
}
