import {
  type KanbanCardMove,
  type KanbanCardSkeletonAnatomy,
  type KanbanColumnColorOption,
  type KanbanColumnData,
  projectCollection,
} from '@tc96/patterns'
import {
  createDealCollection,
  type Deal,
  type DealStage,
  STAGE_COLOR,
} from '../collection/fixtures/deals'
import {
  type CollectionItem,
  collectionItems,
  type ItemStatus,
  itemStatusOptions,
} from '../collection/fixtures/default-collection'

const statusColors: Record<ItemStatus, string> = {
  done: 'var(--color-green-500)',
  'in-progress': 'var(--color-blue-500)',
  todo: 'var(--color-slate-400)',
}

export const boardItems = collectionItems.filter(
  (item) => item.status !== 'done',
)

export const boardColumns: KanbanColumnData<CollectionItem>[] =
  itemStatusOptions.map(({ label, value }) => {
    const cards = boardItems.filter((item) => item.status === value)
    return {
      cards,
      color: statusColors[value],
      count: cards.length,
      id: value,
      title: label,
    }
  })

export const dealColumns = (deals: readonly Deal[]): KanbanColumnData<Deal>[] =>
  projectCollection(createDealCollection(deals), 'stage').map((group) => ({
    cards: [...group.records],
    color: STAGE_COLOR[group.value as DealStage],
    count: group.count,
    id: group.value ?? group.id,
    title: group.label,
  }))

export const columnColorOptions: KanbanColumnColorOption[] = [
  { label: 'Cinza', value: 'var(--color-slate-400)' },
  { label: 'Azul', value: 'var(--color-blue-500)' },
  { label: 'Verde', value: 'var(--color-green-500)' },
  { label: 'Amarelo', value: 'var(--color-yellow-500)' },
  { label: 'Laranja', value: 'var(--color-orange-500)' },
  { label: 'Vermelho', value: 'var(--color-red-500)' },
  { label: 'Roxo', value: 'var(--color-purple-500)' },
]

export const applyCardMove = <TCard extends { id: string }>(
  columns: readonly KanbanColumnData<TCard>[],
  { card, sourceColumnId, targetColumnId, targetIndex }: KanbanCardMove<TCard>,
): KanbanColumnData<TCard>[] =>
  columns.map((column) => {
    const cards = column.cards.filter((current) => current.id !== card.id)
    if (column.id === targetColumnId) {
      cards.splice(targetIndex ?? cards.length, 0, card)
    } else if (column.id !== sourceColumnId) {
      return column
    }
    return { ...column, cards, count: cards.length }
  })

export const dealCardAnatomy: KanbanCardSkeletonAnatomy = {
  assignee: true,
  counts: 3,
  descriptionLines: 1,
  fields: 3,
  menu: true,
}
