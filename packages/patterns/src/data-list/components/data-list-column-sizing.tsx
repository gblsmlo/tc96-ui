'use client'

import { cn } from '@tc96/utils'
import {
  createContext,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

const RESIZE_STEP_PX = 8
const DEFAULT_MIN_COLUMN_SIZE = 20

/** Width in pixels of each column a person resized, by column id. */
export type DataListColumnSizing = Readonly<Record<string, number>>

export interface DataListColumnSizingValue {
  readonly columnSizing: DataListColumnSizing
  readonly getResizeLabel: (columnLabel: string) => string
  /** `null` gives the column its declared width back. */
  readonly resizeColumn: (columnId: string, size: number | null) => void
}

export const DataListColumnSizingContext =
  createContext<DataListColumnSizingValue | null>(null)

export function useDataListColumnStyle(
  columnId: string | undefined,
): CSSProperties | undefined {
  const sizing = useContext(DataListColumnSizingContext)
  const width =
    columnId === undefined ? undefined : sizing?.columnSizing[columnId]
  return width === undefined ? undefined : { width }
}

/** The room the first column can give up before it reaches its minimum width. */
function spareWidthBeside(cell: HTMLElement): number {
  const first = cell.parentElement?.querySelector<HTMLElement>(
    '[data-slot="data-list-header-cell"]',
  )
  if (!first || first === cell) return Number.POSITIVE_INFINITY
  const min = Number.parseFloat(getComputedStyle(first).minWidth) || 0
  return Math.max(0, first.getBoundingClientRect().width - min)
}

export interface DataListResizeHandleProps {
  columnId: string
  columnLabel: string
  maxSize?: number
  minSize?: number
}

/** The separator at the start edge of a column. The first column takes the remaining width, so a wider column takes its pixels from there. */
export function DataListResizeHandle({
  columnId,
  columnLabel,
  maxSize = Number.MAX_SAFE_INTEGER,
  minSize = DEFAULT_MIN_COLUMN_SIZE,
}: DataListResizeHandleProps): ReactElement | null {
  const sizing = useContext(DataListColumnSizingContext)
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ max: number; size: number; x: number } | null>(null)
  const [resizing, setResizing] = useState(false)
  const [measured, setMeasured] = useState(0)
  const size = sizing?.columnSizing[columnId]

  useEffect(() => {
    const cell = ref.current?.parentElement
    if (cell) setMeasured(Math.round(cell.getBoundingClientRect().width))
  }, [size])

  if (sizing === null) return null
  const { getResizeLabel, resizeColumn } = sizing

  const measure = (handle: HTMLElement) => {
    const cell = handle.parentElement as HTMLElement
    const width = cell.getBoundingClientRect().width
    return { max: Math.min(maxSize, width + spareWidthBeside(cell)), width }
  }
  const towardsStart = (handle: HTMLElement) =>
    getComputedStyle(handle).direction === 'rtl' ? 1 : -1
  const resizeTo = (next: number, max: number) =>
    resizeColumn(columnId, Math.round(Math.max(minSize, Math.min(max, next))))

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moved =
      event.key === 'ArrowLeft'
        ? -RESIZE_STEP_PX
        : event.key === 'ArrowRight'
          ? RESIZE_STEP_PX
          : 0
    if (!moved) return
    event.preventDefault()
    const { max, width } = measure(event.currentTarget)
    resizeTo(width + moved * towardsStart(event.currentTarget), max)
  }
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    const { max, width } = measure(event.currentTarget)
    drag.current = { max, size: width, x: event.clientX }
    event.currentTarget.setPointerCapture(event.pointerId)
    setResizing(true)
  }
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = drag.current
    if (start === null || event.clientX === start.x) return
    const moved = (event.clientX - start.x) * towardsStart(event.currentTarget)
    resizeTo(start.size + moved, start.max)
  }
  const stopDragging = () => {
    drag.current = null
    setResizing(false)
  }

  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- the grab area is an ::after box, which a void <hr> cannot render
    <div
      aria-label={getResizeLabel(columnLabel)}
      aria-orientation="vertical"
      aria-valuemax={maxSize}
      aria-valuemin={minSize}
      aria-valuenow={size ?? measured}
      className={cn(
        'absolute inset-y-0 -start-1.5 z-10 w-0.5 cursor-ew-resize touch-none select-none outline-none after:absolute after:inset-y-0 after:-start-1 after:w-3 hover:bg-primary focus-visible:bg-primary',
        resizing ? 'bg-primary' : 'bg-border',
      )}
      data-slot="data-list-resize-handle"
      onDoubleClick={() => resizeColumn(columnId, null)}
      onKeyDown={handleKeyDown}
      onLostPointerCapture={stopDragging}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      ref={ref}
      role="separator"
      tabIndex={0}
    />
  )
}
