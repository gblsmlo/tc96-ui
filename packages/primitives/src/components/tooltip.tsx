'use client'

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import type React from 'react'
import { cn } from '@tc96/utils'

/** Creates a handle that links `TooltipTrigger`s placed outside `Tooltip` to it, optionally carrying a payload per trigger so one popup serves many triggers. */
export const TooltipCreateHandle: typeof TooltipPrimitive.createHandle =
  TooltipPrimitive.createHandle

/** Groups tooltips so that, once one has opened, the next opens at once instead of waiting for `delay`. Also sets the default `delay`. */
export const TooltipProvider: typeof TooltipPrimitive.Provider =
  TooltipPrimitive.Provider

/** Root of a tooltip. Holds the open state and renders nothing itself. */
export const Tooltip: typeof TooltipPrimitive.Root = TooltipPrimitive.Root

/** Element that opens the tooltip on hover or keyboard focus, after `delay` for hover and at once for focus. The popup is a visual hint: it is not linked to the trigger with `aria-describedby`, so give an icon-only trigger an `aria-label`. */
export function TooltipTrigger(
  props: TooltipPrimitive.Trigger.Props,
): React.ReactElement {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

export interface TooltipPopupProps extends TooltipPrimitive.Popup.Props {
  /** Alignment of the popup against the trigger along the side's edge. */
  align?: TooltipPrimitive.Positioner.Props['align']
  /** Side of the trigger the popup opens on. */
  side?: TooltipPrimitive.Positioner.Props['side']
  /** Gap in pixels between the trigger and the popup. */
  sideOffset?: TooltipPrimitive.Positioner.Props['sideOffset']
  /** Element or ref to position against instead of the trigger. */
  anchor?: TooltipPrimitive.Positioner.Props['anchor']
  /** Props for the portal that holds the popup, such as `container`. */
  portalProps?: TooltipPrimitive.Portal.Props
}

/** The small bubble with its portal and positioner: `text-xs`, balanced wrapping, placed above the trigger by default. Keep the content to short text. */
export function TooltipPopup({
  className,
  align = 'center',
  sideOffset = 4,
  side = 'top',
  anchor,
  children,
  portalProps,
  ...props
}: TooltipPopupProps): React.ReactElement {
  return (
    <TooltipPrimitive.Portal {...portalProps}>
      <TooltipPrimitive.Positioner
        align={align}
        anchor={anchor}
        className="z-overlay h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom,transform] data-instant:transition-none"
        data-slot="tooltip-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <TooltipPrimitive.Popup
          className={cn(
            'relative flex h-(--popup-height,auto) w-(--popup-width,auto) origin-(--transform-origin) text-balance rounded-md border bg-popover not-dark:bg-clip-padding text-popover-foreground text-xs shadow-(shadow:--popover-shadow) transition-[width,height,scale,opacity] duration-normal ease-out data-ending-style:ease-in before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-md)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 data-instant:duration-0 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            className,
          )}
          data-slot="tooltip-popup"
          {...props}
        >
          <TooltipPrimitive.Viewport
            className="relative size-full overflow-clip px-(--viewport-inline-padding) py-1 [--viewport-inline-padding:--spacing(2)] data-instant:transition-none **:data-current:data-ending-style:opacity-0 **:data-current:data-starting-style:opacity-0 **:data-previous:data-ending-style:opacity-0 **:data-previous:data-starting-style:opacity-0 **:data-current:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-previous:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-previous:truncate **:data-current:opacity-100 **:data-previous:opacity-100 **:data-current:transition-opacity **:data-previous:transition-opacity"
            data-slot="tooltip-viewport"
          >
            {children}
          </TooltipPrimitive.Viewport>
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { TooltipPrimitive, TooltipPopup as TooltipContent }
