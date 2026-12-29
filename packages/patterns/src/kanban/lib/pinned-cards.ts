import type { KanbanColumnData } from '../types'

/** The cards of a column in two lists, each in the given order. */
export function splitPinnedCards<TCard>(
  cards: readonly TCard[],
  isPinned: ((card: TCard) => boolean) | undefined,
): { pinned: TCard[]; rest: TCard[] } {
  const pinned: TCard[] = []
  const rest: TCard[] = []
  for (const card of cards) (isPinned?.(card) ? pinned : rest).push(card)
  return { pinned, rest }
}

/** The columns with their pinned cards first, so the order the drag reads is the order on screen. A column already in that order is returned as it is. */
export function pinnedFirst<TCard>(
  columns: KanbanColumnData<TCard>[],
  isPinned: ((card: TCard) => boolean) | undefined,
): KanbanColumnData<TCard>[] {
  if (!isPinned) return columns
  return columns.map((column) => {
    const { pinned, rest } = splitPinnedCards(column.cards, isPinned)
    const cards = [...pinned, ...rest]
    return cards.every((card, index) => card === column.cards[index])
      ? column
      : { ...column, cards }
  })
}
