import { DragDropProvider, DragOverlay } from '@dnd-kit/react'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import type { FocusEvent, ReactNode } from 'react'
import { useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { useCollapsedGroups } from '../../../layout-shared/hooks/use-collapsed-groups'
import type {
  CollectionViewLoadingProps,
  CollectionViewSkeletonProps,
} from '../../../layout-shared/types/view-status'
import type { KanbanCardSkeletonAnatomy } from '../../components/kanban-card-skeleton'
import { KanbanColumn } from '../../components/kanban-column'
import { KanbanColumnSelector } from '../../components/kanban-column-selector'
import { useActiveColumnId } from '../../hooks/use-active-column-id'
import { useHorizontalDragScroll } from '../../hooks/use-horizontal-drag-scroll'
import { useKanbanDragAndDrop } from '../../hooks/use-kanban-drag-and-drop'
import {
  createColumnOptions,
  DEFAULT_KANBAN_LOADING_COUNT,
  KANBAN_BOARD_CLASS,
  KANBAN_BOARD_SCROLL_AREA_CLASS,
  KANBAN_MOBILE_PANEL_CLASS,
  KANBAN_STACK_CLASS,
  KANBAN_VIEW_CLASS,
} from '../../lib/board-layout'
import { pinnedFirst } from '../../lib/pinned-cards'
import type {
  KanbanCardMove,
  KanbanColumnActions,
  KanbanColumnData,
} from '../../types'
import { useDragPlugins } from '../../../layout-shared/hooks/use-drag-texts'

/** Props of `KanbanView`. */
export interface KanbanViewProps<TCard = unknown>
  extends
    CollectionViewLoadingProps,
    CollectionViewSkeletonProps<KanbanCardSkeletonAnatomy> {
  /**
   * Columns with their cards; hidden columns stay in the data but are not
   * rendered.
   */
  columns: KanbanColumnData<TCard>[]
  /** Controlled ids of the collapsed columns. */
  collapsedGroupIds?: readonly string[]
  /** Initial collapsed columns when uncontrolled. */
  defaultCollapsedGroupIds?: readonly string[]
  /**
   * Called with the new collapsed column ids; also enables the collapse
   * switch in the column settings.
   */
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
  /**
   * Returns the card of a record, usually a `KanbanCard`. It runs twice per
   * active card (mobile panel and desktop board), so it must be pure and
   * emit no DOM ids.
   */
  renderRecord: (card: TCard) => ReactNode
  /** Stable key of a card. */
  getKey: (card: TCard) => string | number
  /** Accessible name of a card, used by its drag handle. */
  getRecordLabel?: (card: TCard) => string
  /** Accessible name of a card that can be dragged, given its label. Defaults to `Move {label}`. */
  getRecordMoveLabel?: (label: string) => string
  /** Whether a card can be dragged while `onRecordMove` is set; a card it refuses has no drag handle. Defaults to every card. */
  getRecordCanMove?: (card: TCard) => boolean
  /** Whether a card is pinned: it comes first in its column and stays there while the other cards scroll and move. It still drags to another column. */
  getRecordPinned?: (card: TCard) => boolean
  /** Header actions of a column; `undefined` shows none. */
  getGroupActions?: (
    column: KanbanColumnData<TCard>,
  ) => KanbanColumnActions | undefined
  /** Text shown in a column with no cards. */
  emptyGroupLabel?: ReactNode
  /** Label of the column selector shown below `md`. Defaults to `Column`. */
  mobileColumnLabel?: string
  /** Hint of the column selector shown below `md`. */
  mobileColumnHint?: string
  /**
   * Called when a card is dropped or moved by keyboard. Return `true` to
   * accept; `false`, a rejection or a throw rolls the card back.
   */
  onRecordMove?: (move: KanbanCardMove<TCard>) => boolean | Promise<boolean>
  /** Replaces the title of a column. */
  renderGroupTitle?: (column: KanbanColumnData<TCard>) => ReactNode
  /** Extra content in a column header. */
  renderHeaderActions?: (column: KanbanColumnData<TCard>) => ReactNode
}

/**
 * A board of columns of cards with drag and drop. Controlled: the consumer
 * passes the columns and accepts or rejects each move.
 */
export function KanbanView<TCard>({
  columns,
  collapsedGroupIds,
  defaultCollapsedGroupIds,
  onCollapsedGroupIdsChange,
  renderRecord,
  getKey,
  getRecordLabel,
  getRecordMoveLabel,
  getRecordCanMove,
  getRecordPinned,
  getGroupActions,
  emptyGroupLabel,
  loading = false,
  loadingAnatomy,
  loadingCount = DEFAULT_KANBAN_LOADING_COUNT,
  loadingLabel,
  mobileColumnHint,
  mobileColumnLabel,
  onRecordMove,
  renderGroupTitle,
  renderHeaderActions,
}: KanbanViewProps<TCard>) {
  const shownColumns = useMemo(
    () =>
      pinnedFirst(
        columns.filter((column) => !column.hidden),
        getRecordPinned,
      ),
    [columns, getRecordPinned],
  )
  const [activeColumnId, setActiveColumnId] = useActiveColumnId(shownColumns)
  const {
    cardDragEnabled,
    focusCardDragId,
    getCardDragId,
    handleCardFocusRestored,
    handleDragEnd,
    handleDragOver,
    handleDragStart,
    isCardDragging,
    visibleColumns,
  } = useKanbanDragAndDrop({
    columns: shownColumns,
    getKey,
    ...(getRecordPinned ? { getRecordPinned } : {}),
    ...(!loading && onRecordMove ? { onRecordMove } : {}),
  })
  const { isDragging: isBoardDragging, rootRef } = useHorizontalDragScroll()
  const boardContentRef = useRef<HTMLDivElement | null>(null)
  const focusedCardDragIdRef = useRef<string | null>(null)
  const columnOptions = createColumnOptions(shownColumns)
  const cardsByDragId = useMemo(
    () =>
      new Map(
        visibleColumns.flatMap((column) =>
          column.cards.map((card) => [getCardDragId(card), card] as const),
        ),
      ),
    [getCardDragId, visibleColumns],
  )
  const activeColumn = useMemo(
    () =>
      visibleColumns.find((column) => column.id === activeColumnId) ??
      visibleColumns[0],
    [activeColumnId, visibleColumns],
  )
  const columnProps = {
    getCardDragId,
    getKey,
    loading,
    ...(loadingAnatomy ? { loadingAnatomy } : {}),
    loadingCount,
    loadingLabel,
    renderGroupTitle,
    renderHeaderActions,
    renderRecord,
    sortableCards: cardDragEnabled,
    ...(emptyGroupLabel ? { emptyGroupLabel } : {}),
    ...(getRecordLabel ? { getRecordLabel } : {}),
    ...(getRecordMoveLabel ? { getRecordMoveLabel } : {}),
    ...(getRecordCanMove ? { getRecordCanMove } : {}),
    ...(getRecordPinned ? { getRecordPinned } : {}),
  }
  const showHorizontalScrollbar = cardDragEnabled && isBoardDragging
  const collapsible = Boolean(onCollapsedGroupIdsChange)
  const { collapsedGroupIds: collapsedIds, setGroupCollapsed } =
    useCollapsedGroups({
      controlled: collapsedGroupIds,
      defaultValue: defaultCollapsedGroupIds ?? [],
      onChange: onCollapsedGroupIdsChange,
    })
  const getColumnProps = (column: KanbanColumnData<TCard>) => {
    const actions = getGroupActions?.(column)
    const collapsed = collapsedIds.includes(column.id)

    return {
      collapsed,
      ...(actions ? { actions } : {}),
      ...(collapsible
        ? {
            onCollapsedChange: (next: boolean) =>
              setGroupCollapsed(column.id, next),
          }
        : {}),
    }
  }

  const focusCard = useCallback((cardDragId: string) => {
    const card = Array.from(
      boardContentRef.current?.querySelectorAll<HTMLElement>(
        '[data-kanban-card-drag-id]',
      ) ?? [],
    ).find(
      (element) =>
        element.getAttribute('data-kanban-card-drag-id') === cardDragId,
    )

    if (!card) return false
    card.focus({ preventScroll: true })
    card.scrollIntoView({
      behavior: 'instant',
      block: 'nearest',
      inline: 'nearest',
    })
    return true
  }, [])

  useLayoutEffect(() => {
    if (!focusCardDragId) return

    const frame = requestAnimationFrame(() => {
      if (focusCard(focusCardDragId)) handleCardFocusRestored()
    })

    return () => cancelAnimationFrame(frame)
  }, [focusCard, focusCardDragId, handleCardFocusRestored])

  // A card that changes column mounts again, so its focused handle is removed.
  // React holds its events during the commit: that removal never reaches
  // `onBlur`, while a focus the person moved elsewhere does.
  useLayoutEffect(() => {
    const cardDragId = focusedCardDragIdRef.current
    const { activeElement, body } = boardContentRef.current?.ownerDocument ?? {}
    if (!cardDragId || isCardDragging() || activeElement !== body) return
    if (!focusCard(cardDragId)) focusedCardDragIdRef.current = null
  }, [focusCard, isCardDragging, visibleColumns])

  const dragPlugins = useDragPlugins()
  const handleBoardFocus = (event: FocusEvent<HTMLElement>) => {
    focusedCardDragIdRef.current = event.target.getAttribute(
      'data-kanban-card-drag-id',
    )
  }
  const handleBoardBlur = () => {
    focusedCardDragIdRef.current = null
  }

  return (
    <div
      aria-busy={loading ? 'true' : undefined}
      className={KANBAN_VIEW_CLASS}
      data-slot="kanban-view"
    >
      <DragDropProvider
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDragStart={handleDragStart}
        plugins={dragPlugins}
      >
        <div className={KANBAN_STACK_CLASS}>
          <KanbanColumnSelector
            columns={columnOptions}
            onValueChange={setActiveColumnId}
            value={activeColumnId}
            {...(mobileColumnHint ? { hint: mobileColumnHint } : {})}
            {...(mobileColumnLabel ? { label: mobileColumnLabel } : {})}
          />

          <div className={KANBAN_MOBILE_PANEL_CLASS}>
            {activeColumn ? (
              <KanbanColumn
                column={activeColumn}
                {...columnProps}
                sortableCards={false}
                {...getColumnProps(activeColumn)}
              />
            ) : null}
          </div>

          <ScrollArea
            className={cn(
              KANBAN_BOARD_SCROLL_AREA_CLASS,
              '[&_[data-orientation=horizontal][data-slot=scroll-area-scrollbar]]:!delay-0',
              showHorizontalScrollbar
                ? '[&_[data-orientation=horizontal][data-slot=scroll-area-scrollbar]]:!opacity-100'
                : '[&_[data-orientation=horizontal][data-slot=scroll-area-scrollbar]]:!pointer-events-none [&_[data-orientation=horizontal][data-slot=scroll-area-scrollbar]]:!opacity-0',
              cardDragEnabled
                ? '[&_[data-slot=scroll-area-viewport]]:cursor-grab [&_[data-slot=scroll-area-viewport]]:select-none'
                : '[&_[data-slot=scroll-area-viewport]]:cursor-default',
              showHorizontalScrollbar &&
                '[&_[data-slot=scroll-area-viewport]]:cursor-grabbing',
            )}
            data-kanban-board-scroll-area=""
            data-kanban-horizontal-scrollbar={
              showHorizontalScrollbar ? 'visible' : 'hidden'
            }
            fill
            ref={cardDragEnabled ? rootRef : undefined}
            scrollFade
            scrollbarGutter
          >
            <div
              className={KANBAN_BOARD_CLASS}
              onBlur={handleBoardBlur}
              onFocus={handleBoardFocus}
              ref={boardContentRef}
            >
              {visibleColumns.map((column) => (
                <KanbanColumn
                  column={column}
                  key={column.id}
                  {...columnProps}
                  {...getColumnProps(column)}
                />
              ))}
            </div>
          </ScrollArea>
        </div>
        <DragOverlay className="pointer-events-none" dropAnimation={null}>
          {(source) => {
            const card = cardsByDragId.get(String(source.id))
            return card ? renderRecord(card) : null
          }}
        </DragOverlay>
      </DragDropProvider>
    </div>
  )
}
