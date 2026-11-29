import { propertyLabels, viewSettingsLabels } from '@tc96/ui/lib/vocabulary'
import { defaultGridLoadLabels } from '../../shared/grid/labels'
import type { Inventory1Labels, Inventory1LabelsOverride } from './types'

export const defaultInventory1Labels: Inventory1Labels = {
  ...defaultGridLoadLabels,
  addProduct: 'Adicionar produto',
  allSaved: 'Todas as alterações salvas',
  allStatuses: 'Todos',
  cellLabel: (column, value) => `${column}: ${value}`,
  changed: 'Alterado',
  clearFilters: viewSettingsLabels.clearFilters,
  columns: {
    actions: 'Ações',
    category: 'Categoria',
    price: 'Preço',
    product: 'Produto',
    status: propertyLabels.status,
    stock: 'Estoque',
    visible: 'Visível',
  },
  description: 'Edite preços e estoque direto na tabela.',
  discard: 'Descartar',
  empty: 'Nenhum produto para exibir.',
  emptyValue: 'Sem valor',
  errorTitle: 'Não foi possível carregar os produtos',
  filters: viewSettingsLabels.filters,
  loading: 'Carregando produtos',
  lowStock: 'Estoque baixo',
  priceInvalid: 'Informe um preço válido.',
  priceNegative: 'O preço não pode ser negativo.',
  rowActionsFor: (product) => `Ações de ${product}`,
  save: 'Salvar alterações',
  search: 'Buscar produtos',
  statusFilter: propertyLabels.status,
  statuses: {
    active: 'Ativo',
    archived: 'Arquivado',
    draft: 'Rascunho',
  },
  stockNegative: 'O estoque não pode ser negativo.',
  stockNotInteger: 'Use um número inteiro.',
  title: 'Inventário de produtos',
  toolbar: 'Controles do inventário',
  unsavedChanges: (count) =>
    count === 1 ? '1 alteração não salva' : `${count} alterações não salvas`,
  view: viewSettingsLabels.display,
  viewWithFilters: (view, count) => `${view} (${count})`,
  visibleFor: (product) => `Mostrar ${product} na loja`,
}

export function resolveInventory1Labels(
  labels: Inventory1LabelsOverride | undefined,
): Inventory1Labels {
  return {
    ...defaultInventory1Labels,
    ...labels,
    columns: { ...defaultInventory1Labels.columns, ...labels?.columns },
    statuses: { ...defaultInventory1Labels.statuses, ...labels?.statuses },
  }
}
