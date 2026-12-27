'use client'

import { XIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { cn } from '@tc96/utils'
import { type ReactElement, useId, useState } from 'react'
import type { SidePanelProps } from '../core'
import { useReturnFocus } from '../hooks/use-return-focus'
import { clampSize } from '../lib/size'
import { sidePanelVariants } from '../lib/variants'
import { SidePanelHandle } from './side-panel-handle'

interface SidePanelSurfaceProps extends Omit<SidePanelProps, 'open'> {
  onSize: (size: number) => void
  size: number
}

function SidePanelSurface({
  children,
  className,
  closeLabel,
  defaultSize = 320,
  description,
  footer,
  onOpenChange,
  onSize,
  resize,
  side = 'right',
  size,
  title,
  variant = 'fixed',
}: Readonly<SidePanelSurfaceProps>): ReactElement {
  const id = useId()
  const ref = useReturnFocus()
  const { label, maxSize = 480, minSize = 240, onSizeChange } = resize ?? {}
  const bounds = { max: maxSize, min: minSize }
  const width = resize ? clampSize(size, bounds) : defaultSize

  return (
    <section
      aria-describedby={description ? `${id}-description` : undefined}
      aria-labelledby={title ? `${id}-title` : undefined}
      className={cn(sidePanelVariants({ side, variant }), className)}
      data-side={side}
      data-slot="side-panel"
      data-variant={variant}
      id={id}
      ref={ref}
      style={{ width }}
    >
      {title || onOpenChange ? (
        <header className="flex shrink-0 items-start justify-between gap-2 p-4 pb-0">
          <div className="min-w-0 flex-1 space-y-0.5">
            {title ? (
              <h2
                className="font-heading font-semibold text-base leading-snug"
                id={`${id}-title`}
              >
                {title}
              </h2>
            ) : null}
            {description ? (
              <p
                className="text-muted-foreground text-sm"
                id={`${id}-description`}
              >
                {description}
              </p>
            ) : null}
          </div>
          {onOpenChange ? (
            <Button
              aria-label={closeLabel}
              onClick={() => onOpenChange(false)}
              size="icon-sm"
              variant="ghost"
            >
              <XIcon aria-hidden="true" />
            </Button>
          ) : null}
        </header>
      ) : null}
      <div className="min-h-0 flex-1">
        <ScrollArea contentProps={{ className: 'p-4' }}>{children}</ScrollArea>
      </div>
      {footer ? (
        <footer className="flex shrink-0 justify-end gap-2 border-t p-4">
          {footer}
        </footer>
      ) : null}
      {label ? (
        <SidePanelHandle
          bounds={bounds}
          defaultSize={clampSize(defaultSize, bounds)}
          label={label}
          onSize={onSize}
          onSizeChange={onSizeChange}
          panelId={id}
          side={side}
          size={width}
          variant={variant}
        />
      ) : null}
    </section>
  )
}

/** A panel beside the content that never blocks it: `fixed` in a column of its own or `floating` over the content, with a title, a scrolling body, an optional footer and an edge that changes its width. For a panel that must be closed before going on, use `RecordPreview`. */
export function SidePanel({
  open = true,
  ...props
}: Readonly<SidePanelProps>): ReactElement | null {
  const [size, setSize] = useState(props.defaultSize ?? 320)
  if (!open) return null
  return <SidePanelSurface {...props} onSize={setSize} size={size} />
}
