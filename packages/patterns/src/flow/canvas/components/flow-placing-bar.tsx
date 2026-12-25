import { Button } from '@tc96/primitives/button'
import { Kbd } from '@tc96/primitives/kbd'
import { Panel } from '@xyflow/react'
import {
  type ReactElement,
  type RefObject,
  useLayoutEffect,
  useRef,
} from 'react'
import { flowPlacingBarClassName } from '../lib/variants'
import { useFlowCanvasContext } from '../store/flow-canvas-context'

export interface FlowPlacingBarProps {
  canvas: RefObject<HTMLElement | null>
  name: string
  onCancel: () => void
  onPlaceAtCenter: (again: boolean) => void
}

export function FlowPlacingBar({
  canvas,
  name,
  onCancel,
  onPlaceAtCenter,
}: Readonly<FlowPlacingBarProps>): ReactElement {
  const { labels } = useFlowCanvasContext('FlowPlacingBar')
  const bar = useRef<HTMLDivElement>(null)
  const center = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const element = bar.current
    const section = canvas.current
    center.current?.focus({ preventScroll: true })
    return () => {
      if (element?.contains(document.activeElement))
        section?.focus({ preventScroll: true })
    }
  }, [canvas])

  return (
    <Panel
      className={flowPlacingBarClassName}
      data-slot="flow-placing-bar"
      position="top-center"
      ref={bar}
    >
      <span role="status">{labels.place(name)}</span>
      <span className="flex items-center gap-1 text-muted-foreground text-xs pointer-coarse:hidden">
        <Kbd>Shift</Kbd> {labels.placeRepeat}
      </span>
      <span className="flex items-center gap-1">
        <Button
          onClick={(event) => onPlaceAtCenter(event.shiftKey)}
          ref={center}
          size="sm"
          variant="outline"
        >
          {labels.placeCenter}
        </Button>
        <Button onClick={onCancel} size="sm" variant="ghost">
          {labels.placeCancel}
          <Kbd className="pointer-coarse:hidden">Esc</Kbd>
        </Button>
      </span>
    </Panel>
  )
}
