import { CollisionPriority } from '@dnd-kit/abstract'
import { useDroppable } from '@dnd-kit/react'
import { useVocabulary } from '@tc96/primitives/lib/locale'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'
import { memo, useId } from 'react'
import { DEFAULT_KANBAN_LOADING_COUNT } from '../lib/board-layout'
import { createColumnDropId } from '../lib/drag-and-drop'
import { splitPinnedCards } from '../lib/pinned-cards'
import type {
  KanbanBoardColumn,
  KanbanColumnActions,
  KanbanColumnData,
} from '../types'
import type { KanbanCardSkeletonAnatomy } from './kanban-card-skeleton'
import {
  KanbanColumnFrame,
  KanbanColumnSkeletonCards,
} from './kanban-column-frame'
import {
  KanbanColumnSettings,
  type KanbanColumnSettingsProps,
} from './kanban-column-settings'
import { SortableKanbanCard } from './sortable-kanban-card'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultKanbanTexts } from '../lib/texts'

/** Props of `KanbanColumn`. */
export interface KanbanColumnProps<TCard = unknown> {
  /** Column data to render. */
  column: KanbanColumnData<TCard>
  /** Renders the column collapsed; the settings button stays. */
  collapsed?: boolean
  /** Called when the collapse switch changes. */
  onCollapsedChange?: (collapsed: boolean) => void
  /** Returns the card of a record. */
  renderRecord: (card: TCard) => ReactNode
  /** Stable key of a card. */
  getKey: (card: TCard) => string | number
  /** Text shown when the column has no cards. */
  emptyGroupLabel?: ReactNode
  /** Classes merged after the column classes. */
  className?: string
  /** Drag id of a card; set by the view. */
  getCardDragId?: (card: TCard) => string
  /** Accessible name of a card. */
  getRecordLabel?: (card: TCard) => string
  /** Accessible name of a card that can be dragged, given its label. Defaults to `Move {label}`. */
  getRecordMoveLabel?: (label: string) => string
  /** Whether a card drags while `sortableCards` is on. */
  getRecordCanMove?: (card: TCard) => boolean
  /** Whether a card is pinned: it stays at the top of the column while the others scroll. */
  getRecordPinned?: (card: TCard) => boolean
  /** Renders skeleton cards. */
  loading?: boolean
  /** Shape of the skeleton card. */
  loadingAnatomy?: KanbanCardSkeletonAnatomy
  /** Skeleton cards while loading. */
  loadingCount?: number
  /** Accessible name of the skeleton cards. */
  loadingLabel?: string
  /** Replaces the column title. */
  renderGroupTitle?: (column: KanbanColumnData<TCard>) => ReactNode
  /** Extra content in the header. */
  renderHeaderActions?: (column: KanbanColumnData<TCard>) => ReactNode
  /** Makes the cards drag and sort. */
  sortableCards?: boolean
  /** Header actions of the column. */
  actions?: KanbanColumnActions
}

const renderColumnSettings = (props: KanbanColumnSettingsProps) => (
  <KanbanColumnSettings {...props} />
)

function KanbanEmptyState({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <div
      className={cn(
        'min-w-0 max-w-full rounded-md border border-dashed px-3 py-6 text-center text-muted-foreground text-sm',
        className,
      )}
    >
      {children}
    </div>
  )
}

interface KanbanColumnCardsProps<TCard> {
  column: KanbanBoardColumn<TCard>
  emptyGroupLabel: ReactNode
  getCardDragId?: (card: TCard) => string
  getRecordLabel: (card: TCard) => string
  getRecordMoveLabel: (label: string) => string
  getRecordCanMove?: (card: TCard) => boolean
  getRecordPinned?: (card: TCard) => boolean
  getKey: (card: TCard) => string | number
  loading: boolean
  loadingAnatomy?: KanbanCardSkeletonAnatomy
  loadingCount: number
  loadingLabel?: string
  renderRecord: (card: TCard) => ReactNode
  sortableCards: boolean
}

function KanbanColumnCards<TCard>({
  column,
  emptyGroupLabel,
  getCardDragId,
  getRecordLabel,
  getRecordMoveLabel,
  getRecordCanMove,
  getRecordPinned,
  getKey,
  loading,
  loadingAnatomy,
  loadingCount,
  loadingLabel,
  renderRecord,
  sortableCards,
}: KanbanColumnCardsProps<TCard>) {
  if (loading) {
    return (
      <KanbanColumnSkeletonCards
        columnId={column.id}
        count={loadingCount}
        {...(loadingAnatomy ? { anatomy: loadingAnatomy } : {})}
        {...(loadingLabel ? { label: loadingLabel } : {})}
      />
    )
  }

  if (!column.cards.length) {
    return (
      <KanbanEmptyState className="bg-card/60 py-10">
        {emptyGroupLabel}
      </KanbanEmptyState>
    )
  }

  const sortable = sortableCards && getCardDragId

  const { pinned } = splitPinnedCards(column.cards, getRecordPinned)
  const cardOf = (card: TCard, index: number) => (
    <KanbanColumnCard
      card={card}
      columnId={column.id}
      dragLabel={getRecordMoveLabel(getRecordLabel(card))}
      index={index}
      key={getKey(card)}
      pinned={pinned.includes(card)}
      renderRecord={renderRecord}
      {...(sortable && (getRecordCanMove?.(card) ?? true)
        ? { dragId: getCardDragId(card) }
        : {})}
    />
  )
  if (pinned.length === 0) return column.cards.map(cardOf)

  return (
    <>
      <div
        className="sticky top-0 z-20 -mb-2 grid min-w-0 gap-2 rounded-b-lg bg-card pb-2"
        data-slot="kanban-column-pinned-cards"
      >
        {column.cards.map((card, index) =>
          pinned.includes(card) ? cardOf(card, index) : null,
        )}
      </div>
      {column.cards.map((card, index) =>
        pinned.includes(card) ? null : cardOf(card, index),
      )}
    </>
  )
}

interface KanbanColumnCardProps<TCard> {
  card: TCard
  columnId: string
  dragId?: string
  dragLabel: string
  index: number
  pinned: boolean
  renderRecord: (card: TCard) => ReactNode
}

const KanbanColumnCard = memo(function KanbanColumnCard<TCard>({
  card,
  columnId,
  dragId,
  dragLabel,
  index,
  pinned,
  renderRecord,
}: KanbanColumnCardProps<TCard>) {
  const content = (
    <KanbanCardContentSlot card={card} renderRecord={renderRecord} />
  )

  if (dragId === undefined) {
    return (
      <div className="min-w-0 max-w-full" data-kanban-card-container="">
        {content}
      </div>
    )
  }

  return (
    <SortableKanbanCard
      columnId={columnId}
      dragLabel={dragLabel}
      id={dragId}
      index={index}
      pinned={pinned}
    >
      {content}
    </SortableKanbanCard>
  )
}) as <TCard>(props: KanbanColumnCardProps<TCard>) => ReactNode

const KanbanCardContentSlot = memo(function KanbanCardContentSlot<TCard>({
  card,
  renderRecord,
}: Pick<KanbanColumnCardProps<TCard>, 'card' | 'renderRecord'>) {
  return renderRecord(card)
}) as <TCard>(
  props: Pick<KanbanColumnCardProps<TCard>, 'card' | 'renderRecord'>,
) => ReactNode

/** One column of the board: header, count, actions and cards. */
export function KanbanColumn<TCard>({
  column: columnData,
  collapsed = false,
  renderRecord,
  getKey,
  emptyGroupLabel: emptyGroupLabelProp,
  className,
  getCardDragId,
  getRecordLabel = (card) => String(getKey(card)),
  getRecordMoveLabel: getRecordMoveLabelProp,
  getRecordCanMove,
  getRecordPinned,
  loading = false,
  loadingAnatomy,
  loadingCount = DEFAULT_KANBAN_LOADING_COUNT,
  loadingLabel,
  renderGroupTitle,
  renderHeaderActions,
  sortableCards = false,
  actions,
  onCollapsedChange,
}: KanbanColumnProps<TCard>) {
  const texts = usePatternTexts('kanban', defaultKanbanTexts)
  const { viewStatus: viewStatusLabels } = useVocabulary()
  const emptyGroupLabel = emptyGroupLabelProp ?? viewStatusLabels.emptyColumn
  const getRecordMoveLabel = getRecordMoveLabelProp ?? texts.moveRecord
  const column: KanbanBoardColumn<TCard> = collapsed
    ? { ...columnData, collapsed }
    : columnData
  const instanceId = useId()
  const { ref } = useDroppable({
    accept: 'kanban-card',
    collisionPriority: CollisionPriority.Lowest,
    id: createColumnDropId(column.id, instanceId),
    data: { columnId: column.id, type: 'column' },
    disabled: !sortableCards || !!column.collapsed,
    type: 'kanban-column',
  })

  return (
    <KanbanColumnFrame
      bodyRef={ref}
      column={column}
      loading={loading}
      renderSettings={renderColumnSettings}
      {...(actions ? { actions } : {})}
      {...(className ? { className } : {})}
      {...(onCollapsedChange ? { onCollapsedChange } : {})}
      {...(renderGroupTitle ? { renderGroupTitle } : {})}
      {...(renderHeaderActions ? { renderHeaderActions } : {})}
    >
      <KanbanColumnCards
        column={column}
        emptyGroupLabel={emptyGroupLabel}
        getRecordLabel={getRecordLabel}
        getRecordMoveLabel={getRecordMoveLabel}
        {...(getRecordCanMove ? { getRecordCanMove } : {})}
        {...(getRecordPinned ? { getRecordPinned } : {})}
        getKey={getKey}
        loading={loading}
        {...(loadingAnatomy ? { loadingAnatomy } : {})}
        loadingCount={loadingCount}
        renderRecord={renderRecord}
        sortableCards={sortableCards}
        {...(getCardDragId ? { getCardDragId } : {})}
        {...(loadingLabel ? { loadingLabel } : {})}
      />
    </KanbanColumnFrame>
  )
}
