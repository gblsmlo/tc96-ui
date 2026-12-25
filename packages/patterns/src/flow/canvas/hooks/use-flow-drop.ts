import {
  type DragEvent as ReactDragEvent,
  useCallback,
  useEffect,
  useState,
} from 'react'
import {
  FLOW_STEP_TRANSFER_TYPE,
  type FlowStepType,
  parseStepTransfer,
} from '../core'
import type { DraggedStep, StepPointer } from './use-step-pointer'

const transparentPixel =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

export interface UseFlowDropOptions {
  disabled?: boolean
  pointer: StepPointer
}

const isFromPortal = ({ currentTarget, target }: ReactDragEvent) =>
  !(target instanceof Node && currentTarget.contains(target))

const draggedType = (transfer: DataTransfer | null) =>
  parseStepTransfer(transfer?.getData(FLOW_STEP_TRANSFER_TYPE))

export function useFlowDrop({ disabled = false, pointer }: UseFlowDropOptions) {
  const { dropAt, moveTo } = pointer
  const [dragged, setDragged] = useState<DraggedStep | null>(null)

  useEffect(() => {
    if (disabled) return
    const noDragImage = new Image()
    noDragImage.src = transparentPixel
    let type: FlowStepType | null = null

    const follow = ({ clientX: x, clientY: y }: DragEvent) => {
      if (!type) return
      const connectionId = moveTo(type, { x, y })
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
  }, [disabled, moveTo])

  const onDragOver = useCallback(
    (event: ReactDragEvent) => {
      if (disabled || isFromPortal(event)) return
      if (!event.dataTransfer.types.includes(FLOW_STEP_TRANSFER_TYPE)) return
      event.preventDefault()
      event.dataTransfer.dropEffect = 'copy'
    },
    [disabled],
  )

  const onDrop = useCallback(
    (event: ReactDragEvent) => {
      if (disabled || isFromPortal(event)) return
      const type = draggedType(event.dataTransfer)
      if (!type) return
      event.preventDefault()
      dropAt(type, { x: event.clientX, y: event.clientY })
    },
    [disabled, dropAt],
  )

  return { dragged, onDragOver, onDrop }
}
