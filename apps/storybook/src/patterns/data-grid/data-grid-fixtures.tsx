import type { Decorator } from '@storybook/react-vite'
import type {
  DataGridColumnDef,
  DataGridConditionFilterLabels,
  DataGridConditionOperator,
  DataGridProps,
  DataGridSelectOption,
} from '@tc96/patterns'
import { propertyLabels, viewSettingsLabels } from '../../config/vocabulary.ts'
import {
  type CollectionItem,
  collectionItems,
  itemPriorityOptions,
  itemStatusOptions,
} from '../collection/fixtures/default-collection'

export interface GridItem extends CollectionItem {
  due: string
}

const toSelectOptions = (
  options: readonly DataGridSelectOption[],
): DataGridSelectOption[] =>
  options.map(({ label, value }) => ({ label, value }))

const itemStatusSelectOptions = toSelectOptions(itemStatusOptions)

const itemPrioritySelectOptions = toSelectOptions(itemPriorityOptions)

export const gridItems: readonly GridItem[] = collectionItems.map((item) => ({
  ...item,
  due: item.day,
}))

export const GRID_PAGE_SIZE = 5

export const TASK_PAGE_SIZE = 5

export const itemColumns: DataGridColumnDef<GridItem>[] = [
  {
    accessorKey: 'title',
    header: 'Item',
    meta: { grow: true, label: 'Item', type: 'title' },
    size: 220,
  },
  {
    accessorKey: 'status',
    header: propertyLabels.status,
    meta: {
      editable: true,
      label: propertyLabels.status,
      options: itemStatusSelectOptions,
      type: 'status',
      variant: 'select',
    },
    size: 160,
  },
  {
    accessorKey: 'owner',
    header: propertyLabels.owner,
    meta: { label: propertyLabels.owner, type: 'person' },
    size: 160,
  },
  {
    accessorKey: 'priority',
    header: propertyLabels.priority,
    meta: {
      badgeVariant: 'outline',
      label: propertyLabels.priority,
      options: itemPrioritySelectOptions,
      type: 'select',
      variant: 'badge',
    },
    size: 130,
  },
  {
    accessorKey: 'due',
    header: propertyLabels.dueDate,
    meta: { label: propertyLabels.dueDate, type: 'date', variant: 'date' },
    size: 130,
  },
  {
    accessorKey: 'hours',
    header: 'Horas',
    meta: { align: 'end', label: 'Horas', type: 'number', variant: 'number' },
    size: 110,
  },
  {
    accessorKey: 'billable',
    header: 'Faturável',
    meta: {
      align: 'center',
      checkedLabel: 'Marcado',
      label: 'Faturável',
      type: 'checkbox',
      uncheckedLabel: 'Desmarcado',
      variant: 'checkbox',
    },
    size: 120,
  },
]

export interface InventoryRecord {
  id: string
  name: string
  price: number
  sku: string
}

export const inventoryRecords: readonly InventoryRecord[] = [
  { id: 'INV-1', name: 'Teclado mecânico', price: 349.9, sku: 'KB-100' },
  { id: 'INV-2', name: 'Mouse sem fio', price: 129, sku: 'MS-210' },
  { id: 'INV-3', name: 'Monitor 27 polegadas', price: 1899, sku: 'MN-270' },
]

export const PRICE_NEGATIVE_MESSAGE = 'O preço não pode ser negativo.'
export const SKU_REQUIRED_MESSAGE = 'O SKU é obrigatório.'

export interface QueueTask {
  id: string
  status: string
  subtasks?: QueueTask[]
  title: string
}

export const queue: QueueTask[] = [
  {
    id: 'T-1',
    status: 'Em andamento',
    subtasks: [
      { id: 'T-1a', status: 'Concluída', title: 'Revisar o contrato' },
      { id: 'T-1b', status: 'A fazer', title: 'Coletar as assinaturas' },
    ],
    title: 'Fechar o contrato de Atlas',
  },
  { id: 'T-2', status: 'A fazer', title: 'Atualizar o painel de renovações' },
  {
    id: 'T-3',
    status: 'A fazer',
    subtasks: [{ id: 'T-3a', status: 'A fazer', title: 'Mapear os riscos' }],
    title: 'Planejar o trimestre',
  },
  { id: 'T-4', status: 'Concluída', title: 'Enviar o resumo semanal' },
]

export const subtasksOf = (task: QueueTask) => task.subtasks

export const conditionLabels: DataGridConditionFilterLabels = {
  addFilter: 'Filtros',
  clearFilters: viewSettingsLabels.clearFilters,
  condition: (field) => `Filtro: ${field}`,
  conditionActions: (field) => `Ações do filtro ${field}`,
  editValue: (field) => `Valor de ${field}`,
  noFields: 'Nenhum campo encontrado.',
  noValue: 'Escolher valor',
  rangeFrom: 'De',
  rangeSeparator: 'e',
  rangeTo: 'Até',
  removeCondition: 'Remover filtro',
  searchFields: 'Buscar campo',
  valuePlaceholder: 'Digite um valor',
}

export const operatorLabels: Record<DataGridConditionOperator, string> = {
  after: 'depois de',
  before: 'antes de',
  between: 'entre',
  contains: 'contém',
  eq: 'igual a',
  gt: 'maior que',
  is: 'é',
  'is-any-of': 'é um de',
  'is-not': 'não é',
  lt: 'menor que',
}

export const dataGridControls = {
  include: [
    'density',
    'emptyMessage',
    'loading',
    'loadingCount',
    'showPagination',
  ] satisfies (keyof DataGridProps<GridItem>)[],
}

export const DataGridCanvas: Decorator = (Story) => (
  <div className="w-[calc(100vw-2rem)] max-w-[1280px] p-4">
    <Story />
  </div>
)
