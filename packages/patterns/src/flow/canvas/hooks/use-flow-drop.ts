import { useReactFlow } from '@xyflow/react'
import {
  type DragEvent as ReactDragEvent,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import {
  FLOW_STEP_TRANSFER_TYPE,
  type FlowConnection,
  type FlowStepType,
  parseStepTransfer,
} from '../core'
import {
  centeredStepPosition,
  connectionAt,
  type DropTargetOptions,
} from '../lib/drop-target'
import type { FlowPosition } from '../types'

const outsideScale = 0.8
const underTheInsertPoint = '36%'
const transparentPixel =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

export interface UseFlowDropOptions extends DropTargetOptions {
  canvas: RefObject<HTMLElement | null>
  disabled?: boolean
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

const draggedType = (transfer: DataTransfer | null) =>
  parseStepTransfer(transfer?.getData(FLOW_STEP_TRANSFER_TYPE))

export function useFlowDrop(options: UseFlowDropOptions) {
  const { canvas, disabled = false, grid, onStepDrop } = options
  const { getZoom, screenToFlowPosition } = useReactFlow()
  const [dragged, setDragged] = useState<DraggedStep | null>(null)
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

  useEffect(() => {
    if (disabled) return
    const noDragImage = new Image()
    noDragImage.src = transparentPixel
    let type: FlowStepType | null = null

    const follow = ({ clientX: x, clientY: y }: DragEvent) => {
      const area = canvas.current?.getBoundingClientRect()
      if (!type || !area) return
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
      setDragged((current) =>
        current && current.connectionId !== connectionId
          ? { ...current, connectionId }
          : current,
      )
    }
    const start = (event: DragEvent) => {
      type = draggedType(event.dataTransfer)
      if (!type) return
      event.dataTransfer?.setDragImage(noDragImage, 0, 0)
      setDragged({ connectionId: null, type })
    }
    const end = () => {
      type = null
      setDragged(null)
    }

    document.addEventListener('dragstart', start)
    document.addEventListener('dragover', follow)
    document.addEventListener('dragend', end)
    document.addEventListener('drop', end)
    return () => {
      document.removeEventListener('dragstart', start)
      document.removeEventListener('dragover', follow)
      document.removeEventListener('dragend', end)
      document.removeEventListener('drop', end)
      setDragged(null)
    }
  }, [canvas, disabled, getZoom, targetOf])

  const onDragOver = useCallback(
    (event: ReactDragEvent) => {
      if (disabled) return
      if (!event.dataTransfer.types.includes(FLOW_STEP_TRANSFER_TYPE)) return
      event.preventDefault()
      event.dataTransfer.dropEffect = 'copy'
    },
    [disabled],
  )

  const onDrop = useCallback(
    (event: ReactDragEvent) => {
      if (disabled) return
      const type = draggedType(event.dataTransfer)
      if (!type) return
      event.preventDefault()
      const client = { x: event.clientX, y: event.clientY }
      const position = centeredStepPosition(
        screenToFlowPosition(client, { snapToGrid: false }),
        grid,
      )
      const connection = targetOf(type, client)
      if (connection) onStepDrop?.(type, position, connection)
      else onStepDrop?.(type, position)
    },
    [disabled, grid, onStepDrop, screenToFlowPosition, targetOf],
  )

  return { dragged, onDragOver, onDrop, preview }
}
