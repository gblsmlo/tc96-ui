import { useReactFlow } from '@xyflow/react'
import { type RefObject, useCallback, useEffect, useRef } from 'react'
import type { FlowConnection, FlowStepType } from '../core'
import {
  centeredStepPosition,
  connectionAt,
  type DropTargetOptions,
} from '../lib/drop-target'
import type { FlowPosition } from '../types'

const outsideScale = 0.8
const underTheInsertPoint = '36%'

export interface UseStepPointerOptions extends DropTargetOptions {
  canvas: RefObject<HTMLElement | null>
  grid?: readonly [number, number]
  onStepDrop?: (
    type: FlowStepType,
    position: FlowPosition,
    connection?: FlowConnection,
  ) => void
}

export interface DraggedStep {
  connectionId: string | null
  type: FlowStepType
}

export function useStepPointer(options: UseStepPointerOptions) {
  const { canvas } = options
  const { getZoom, screenToFlowPosition } = useReactFlow()
  const preview = useRef<HTMLDivElement>(null)
  const latest = useRef(options)

  useEffect(() => {
    latest.current = options
  })

  const targetOf = useCallback(
    (type: FlowStepType, client: FlowPosition) =>
      type.kind === 'trigger'
        ? null
        : connectionAt(
            screenToFlowPosition(client, { snapToGrid: false }),
            latest.current,
          ),
    [screenToFlowPosition],
  )

  const moveTo = useCallback(
    (type: FlowStepType, { x, y }: FlowPosition): string | null => {
      const area = canvas.current?.getBoundingClientRect()
      if (!area) return null
      const inside =
        x >= area.left && x <= area.right && y >= area.top && y <= area.bottom
      const connectionId = inside
        ? (targetOf(type, { x, y })?.id ?? null)
        : null
      const element = preview.current
      if (element) {
        const scale = inside ? getZoom() : outsideScale
        const offset = connectionId ? underTheInsertPoint : '-50%'
        element.style.transform = `translate(${x}px, ${y}px) scale(${scale}) translate(-50%, ${offset})`
        element.style.visibility = 'visible'
      }
      return connectionId
    },
    [canvas, getZoom, targetOf],
  )

  const hide = useCallback(() => {
    if (preview.current) preview.current.style.visibility = 'hidden'
  }, [])

  const dropAt = useCallback(
    (type: FlowStepType, client: FlowPosition) => {
      const { grid, onStepDrop } = latest.current
      const position = centeredStepPosition(
        screenToFlowPosition(client, { snapToGrid: false }),
        grid,
      )
      const connection = targetOf(type, client)
      if (connection) onStepDrop?.(type, position, connection)
      else onStepDrop?.(type, position)
    },
    [screenToFlowPosition, targetOf],
  )

  return { dropAt, hide, moveTo, preview }
}

export type StepPointer = ReturnType<typeof useStepPointer>
