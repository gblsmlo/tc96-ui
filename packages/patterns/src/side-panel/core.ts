import type { ReactNode } from 'react'

export type SidePanelSide = 'left' | 'right'
export type SidePanelVariant = 'fixed' | 'floating'

export interface SidePanelResize {
  /** Names the handle; use the name of the panel, such as "Conversations". */
  label: string
  /** Largest width, in pixels. Defaults to 480. */
  maxSize?: number
  /** Smallest width, in pixels. Defaults to 240. */
  minSize?: number
  /** Called with the width, in pixels, when a drag ends and on each key; save it and pass it back as `defaultSize`. */
  onSizeChange?: (size: number) => void
}

export interface SidePanelProps {
  /** Sets the content, which scrolls between the header and the footer. */
  children?: ReactNode
  /** Adds layout classes to the panel, such as the ones that hide it in a narrow space. */
  className?: string
  /** Names the close button, which renders only with `onOpenChange`. */
  closeLabel?: string
  /** Sets the width when the panel mounts, in pixels. Defaults to 320. */
  defaultSize?: number
  /** Sets the text under the title. */
  description?: ReactNode
  /** Renders content below the scrolling area, for actions that stay in view. */
  footer?: ReactNode
  /** Called with `false` by the close button. */
  onOpenChange?: (open: boolean) => void
  /** Controls whether the panel is open. Defaults to `true`. */
  open?: boolean
  /** Lets the person change the width on the edge that faces the content; without it the width is fixed. */
  resize?: SidePanelResize
  /** The side of the content the panel sits on. Defaults to `right`. */
  side?: SidePanelSide
  /** Sets the title, which names the panel; without it no header renders. */
  title?: ReactNode
  /** `fixed` takes its own column, with a line between it and the content; `floating` hovers over the content, 16px from the edges of the parent, which needs `position: relative`. Defaults to `fixed`. */
  variant?: SidePanelVariant
}
