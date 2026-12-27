import { type PointerEvent, type ReactElement, useRef, useState } from 'react'
import type { SidePanelResize, SidePanelSide, SidePanelVariant } from '../core'
import { keyedSize, movedSize, type SidePanelBounds } from '../lib/size'
import { sidePanelHandleVariants } from '../lib/variants'

export interface SidePanelHandleProps extends Pick<
  SidePanelResize,
  'label' | 'onSizeChange'
> {
  bounds: SidePanelBounds
  defaultSize: number
  onSize: (size: number) => void
  panelId: string
  side: SidePanelSide
  size: number
  variant: SidePanelVariant
}

/** The edge that changes the width: drag it, use the arrows, Home and End, or double-click to return to the first width. */
export function SidePanelHandle({
  bounds,
  defaultSize,
  label,
  onSize,
  onSizeChange,
  panelId,
  side,
  size,
  variant,
}: Readonly<SidePanelHandleProps>): ReactElement {
  const drag = useRef({ from: size, to: size, x: 0 })
  const [resizing, setResizing] = useState(false)

  const resizeTo = (next: number) => {
    onSize(next)
    onSizeChange?.(next)
  }

  const start = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { from: size, to: size, x: event.clientX }
    setResizing(true)
  }

  return (
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an hr takes no focus or value; WAI-ARIA defines the window splitter as a focusable separator
    <div
      aria-controls={panelId}
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemax={bounds.max}
      aria-valuemin={bounds.min}
      aria-valuenow={size}
      className={sidePanelHandleVariants({ side, variant })}
      data-resizing={resizing ? '' : undefined}
      data-slot="side-panel-handle"
      onDoubleClick={() => resizeTo(defaultSize)}
      onKeyDown={(event) => {
        const next = keyedSize(size, event.key, side, bounds)
        if (next === undefined) return
        event.preventDefault()
        resizeTo(next)
      }}
      onLostPointerCapture={() => {
        setResizing(false)
        const { from, to } = drag.current
        if (to !== from) onSizeChange?.(to)
      }}
      onPointerDown={start}
      onPointerMove={(event) => {
        if (!resizing) return
        const { from, x } = drag.current
        drag.current.to = movedSize(from, event.clientX - x, side, bounds)
        onSize(drag.current.to)
      }}
      role="separator"
      tabIndex={0}
    />
  )
}
