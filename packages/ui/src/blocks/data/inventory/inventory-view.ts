import {
  collectionViewType,
  defineCollectionView,
} from '@tc96/ui/patterns/collection-view/core'
import { inventoryStatuses } from './inventory-options'
import type { InventoryRow } from './types'

export const inventoryView = defineCollectionView({
  key: 'inventory',
  record: {
    type: collectionViewType<InventoryRow>(),
    key: 'id',
    label: 'name',
    openWhen: { openable: true },
  },
  layouts: { datatable: true },
  columns: [
    { id: 'product', size: 260, loading: 'title' },
    { id: 'category', size: 160, loading: 'text' },
    { id: 'price', size: 150, align: 'end', loading: 'text' },
    { id: 'stock', size: 130, align: 'end', loading: 'text' },
    { id: 'status', size: 130, loading: 'badge' },
    { id: 'visible', size: 110, loading: 'control' },
  ],
  filters: { status: { options: inventoryStatuses, icon: 'status' } },
  actions: {
    edit: { on: 'row' },
    duplicate: { on: 'row' },
    archive: { on: 'row', tone: 'destructive' },
  },
  edits: ['price', 'stock', 'visible'],
  events: {
    discard: collectionViewType<null>(),
    save: collectionViewType<null>(),
    search: collectionViewType<string>(),
  },
  create: {},
  pagination: true,
  labels: {
    columns: {
      product: 'Produto',
      category: 'Categoria',
      price: 'Preço',
      stock: 'Estoque',
      status: 'Status',
      visible: 'Visível',
    },
    filters: { status: 'Status' },
    options: {
      status: { active: 'Ativo', draft: 'Rascunho', archived: 'Arquivado' },
    },
    anyValue: { status: 'Todos' },
    actions: {
      edit: 'Editar detalhes',
      duplicate: 'Duplicar',
      archive: 'Arquivar',
    },
  },
  texts: {
    allSaved: 'Todas as alterações salvas',
    changed: 'Alterado',
    create: 'Adicionar produto',
    discard: 'Descartar',
    empty: 'Nenhum produto para exibir.',
    emptyFiltered: 'Nenhum produto com esses filtros.',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar os produtos',
    loading: 'Carregando produtos',
    lowStock: 'Estoque baixo',
    pagination: 'Paginação da tabela',
    priceInvalid: 'Informe um preço válido.',
    priceNegative: 'O preço não pode ser negativo.',
    retry: 'Tentar novamente',
    save: 'Salvar alterações',
    search: 'Buscar produtos',
    stockNegative: 'O estoque não pode ser negativo.',
    stockNotInteger: 'Use um número inteiro.',
    title: 'Inventário de produtos',
    toolbar: 'Controles do inventário',
    unsavedChanges: {
      one: '{count} alteração não salva',
      other: '{count} alterações não salvas',
    },
    visibleFor: 'Mostrar {label} na loja',
  },
})
