import {
  type MouseEvent as ReactMouseEvent,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react'
import type { FlowStepType } from '../core'
import type { DraggedStep, StepPointer } from './use-step-pointer'

export interface UseFlowPlacingOptions {
  canvas: RefObject<HTMLElement | null>
  onPlacingChange?: (type: FlowStepType | null) => void
  pointer: StepPointer
  type: FlowStepType | null
}

const primaryButton = 0

const isOnFlow = (canvas: HTMLElement | null, target: EventTarget | null) =>
  target instanceof Element &&
  Boolean(canvas?.contains(target)) &&
  target.closest('.react-flow__renderer') !== null

export function useFlowPlacing({
  canvas,
  onPlacingChange,
  pointer,
  type,
}: UseFlowPlacingOptions) {
  const { dropAt, hide, moveTo } = pointer
  const [connectionId, setConnectionId] = useState<string | null>(null)
  const change = useRef(onPlacingChange)

  useEffect(() => {
    change.current = onPlacingChange
  })

  useEffect(() => {
    if (!type) return
    const follow = (event: PointerEvent) => {
      if (isOnFlow(canvas.current, event.target))
        setConnectionId(moveTo(type, { x: event.clientX, y: event.clientY }))
      else {
        hide()
        setConnectionId(null)
      }
    }
    const cancel = () => change.current?.(null)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) cancel()
    }
    document.addEventListener('pointermove', follow)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('dragstart', cancel)
    return () => {
      document.removeEventListener('pointermove', follow)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('dragstart', cancel)
      setConnectionId(null)
    }
  }, [canvas, hide, moveTo, type])

  const placeAt = (point: { x: number; y: number }, again: boolean) => {
    if (!type) return
    dropAt(type, point)
    if (!again) change.current?.(null)
  }

  const placed: DraggedStep | null = type ? { connectionId, type } : null

  return {
    onClickCapture: (event: ReactMouseEvent) => {
      if (!type || !isOnFlow(canvas.current, event.target)) return
      event.stopPropagation()
      placeAt({ x: event.clientX, y: event.clientY }, event.shiftKey)
    },
    onPressCapture: (event: ReactMouseEvent) => {
      if (!type || event.button !== primaryButton) return
      if (isOnFlow(canvas.current, event.target)) event.stopPropagation()
    },
    placeAtCenter: (again: boolean) => {
      const area = canvas.current?.getBoundingClientRect()
      if (!area) return
      placeAt(
        { x: area.left + area.width / 2, y: area.top + area.height / 2 },
        again,
      )
    },
    placed,
  }
}
