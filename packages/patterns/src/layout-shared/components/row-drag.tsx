'use client'

import type { Plugins } from '@dnd-kit/abstract'
import { Accessibility, KeyboardSensor, PointerSensor } from '@dnd-kit/dom'
import {
  DragDropProvider,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from '@dnd-kit/react'
import {
  isSortable,
  isSortableOperation,
  useSortable,
} from '@dnd-kit/react/sortable'
import { DotsSixVerticalIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { useCallback, useMemo } from 'react'
import { useLatestCallback } from '../hooks/use-latest-callback'
import { RowReorderContext } from '../hooks/use-row-reorder'
import { type RowDragAnnouncements, resolveRowMove } from '../lib/row-reorder'
import type { RowDragHandleProps } from './row-drag-handle'
import type { ActiveRowReorderProviderProps } from './row-reorder-provider'
import { useDragPlugins, useDragTexts } from '../hooks/use-drag-texts'

const ROW_DRAG_SENSORS = [
  PointerSensor,
  KeyboardSensor.configure({
    keyboardCodes: {
      cancel: ['Escape'],
      down: ['ArrowDown'],
      end: ['Space', 'Tab'],
      left: ['ArrowLeft'],
      right: ['ArrowRight'],
      start: ['Space'],
      up: ['ArrowUp'],
    },
  }),
]

export function SortableRowDragHandle({
  dragType,
  index,
  label,
  rowId,
  rowSelector,
  slot,
}: RowDragHandleProps & { index: number }) {
  const { roleDescription } = useDragTexts()
  const { handleRef, isDragSource, ref } = useSortable({
    accept: dragType,
    data: { type: dragType },
    group: dragType,
    id: rowId,
    index,
    sensors: ROW_DRAG_SENSORS,
    transition: null,
    type: dragType,
  })
  const setHandle = useCallback(
    (node: HTMLButtonElement | null) => {
      handleRef(node)
      ref(node?.closest<HTMLElement>(rowSelector) ?? null)
    },
    [handleRef, ref, rowSelector],
  )

  return (
    <Button
      aria-label={label}
      aria-roledescription={roleDescription}
      className="cursor-grab touch-none"
      data-dragging={isDragSource || undefined}
      data-slot={slot}
      ref={setHandle}
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      <DotsSixVerticalIcon aria-hidden="true" />
    </Button>
  )
}

export function ActiveRowReorderProvider({
  announcements,
  children,
  getCollectionIndexes,
  indexByRowId,
  onRowMove,
  rowIds,
}: ActiveRowReorderProviderProps) {
  const context = useMemo(() => ({ indexByRowId }), [indexByRowId])
  const handleDragEnd = useLatestCallback((event: DragEndEvent) => {
    if (event.canceled || !isSortableOperation(event.operation)) return
    const { source, target } = event.operation
    if (!(source && target)) return
    const move = resolveRowMove({
      collectionIndexes: getCollectionIndexes(),
      rowIds,
      sourceId: String(source.id),
      targetIndex: target.index,
    })
    if (move) onRowMove?.(move)
  })
  const getAnnouncements = useLatestCallback(() => announcements)
  const getRowCount = useLatestCallback(() => rowIds.length)
  const hasAnnouncements = Boolean(announcements)
  const hasOverAnnouncement = Boolean(announcements?.over)
  const dragPlugins = useDragPlugins()
  const texts = useDragTexts()
  const instructions = announcements?.instructions ?? texts.instructions
  const plugins = useMemo(
    () =>
      hasAnnouncements
        ? createPlugins({
            getAnnouncements,
            getRowCount,
            hasOverAnnouncement,
            instructions,
          })
        : dragPlugins,
    [
      dragPlugins,
      getAnnouncements,
      getRowCount,
      hasAnnouncements,
      hasOverAnnouncement,
      instructions,
    ],
  )

  return (
    <RowReorderContext value={context}>
      <DragDropProvider onDragEnd={handleDragEnd} plugins={plugins}>
        {children}
      </DragDropProvider>
    </RowReorderContext>
  )
}

interface CreatePluginsInput {
  getAnnouncements: () => RowDragAnnouncements | undefined
  getRowCount: () => number
  hasOverAnnouncement: boolean
  instructions: string
}

function createPlugins({
  getAnnouncements,
  getRowCount,
  hasOverAnnouncement,
  instructions,
}: CreatePluginsInput) {
  const configured = Accessibility.configure({
    announcements: {
      dragend: (event: DragEndEvent) => {
        const { operation } = event
        if (!isSortable(operation.source)) return
        return getAnnouncements()?.end({
          canceled: event.canceled,
          fromIndex: operation.source.initialIndex,
          rowCount: getRowCount(),
          rowId: String(operation.source.id),
          toIndex: operation.source.index,
        })
      },
      dragover: hasOverAnnouncement
        ? (event: DragOverEvent) => {
            const { operation } = event
            if (!isSortableOperation(operation)) return
            const { source, target } = operation
            if (!(source && target) || source.id === target.id) return
            return getAnnouncements()?.over?.({
              index: source.index,
              overIndex: target.index,
              overRowId: String(target.id),
              rowCount: getRowCount(),
              rowId: String(source.id),
            })
          }
        : undefined,
      dragstart: (event: DragStartEvent) => {
        const { operation } = event
        if (!isSortable(operation.source)) return
        return getAnnouncements()?.start({
          index: operation.source.index,
          rowCount: getRowCount(),
          rowId: String(operation.source.id),
        })
      },
    },
    screenReaderInstructions: { draggable: instructions },
  })
  return (defaults: Plugins): Plugins =>
    defaults.map((plugin) => (plugin === Accessibility ? configured : plugin))
}
