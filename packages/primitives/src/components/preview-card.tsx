'use client'

import { PreviewCard as PreviewCardPrimitive } from '@base-ui/react/preview-card'
import type React from 'react'
import { cn } from '@tc96/utils'

/** Root of the preview card, a sighted-user preview of a link that opens on hover or keyboard focus. Holds the open state and renders nothing itself. */
export const PreviewCard: typeof PreviewCardPrimitive.Root =
  PreviewCardPrimitive.Root

/** The link (or element) that opens the card after `delay` and closes it `closeDelay` after the pointer leaves. It gets no `aria-haspopup`, `aria-expanded` or `aria-describedby`: the card is not available to assistive technology, so the link must make sense on its own. */
export function PreviewCardTrigger({
  ...props
}: PreviewCardPrimitive.Trigger.Props): React.ReactElement {
  return (
    <PreviewCardPrimitive.Trigger data-slot="preview-card-trigger" {...props} />
  )
}

export interface PreviewCardPopupProps
  extends PreviewCardPrimitive.Popup.Props {
  /** Alignment of the card against the trigger along the side's edge. */
  align?: PreviewCardPrimitive.Positioner.Props['align']
  /** Side of the trigger the card opens on. */
  side?: PreviewCardPrimitive.Positioner.Props['side']
  /** Gap in pixels between the trigger and the card. */
  sideOffset?: PreviewCardPrimitive.Positioner.Props['sideOffset']
  /** Element or ref to position against instead of the trigger. */
  anchor?: PreviewCardPrimitive.Positioner.Props['anchor']
  /** Props for the portal that holds the card, such as `container`. */
  portalProps?: PreviewCardPrimitive.Portal.Props
}

/** The floating card with its portal and positioner: 16rem wide with `p-4`, placed under the trigger by default. It stays open while the pointer is over it. */
export function PreviewCardPopup({
  className,
  children,
  align = 'center',
  side = 'bottom',
  sideOffset = 4,
  anchor,
  portalProps,
  ...props
}: PreviewCardPopupProps): React.ReactElement {
  return (
    <PreviewCardPrimitive.Portal {...portalProps}>
      <PreviewCardPrimitive.Positioner
        align={align}
        anchor={anchor}
        className="z-overlay"
        data-slot="preview-card-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <PreviewCardPrimitive.Popup
          className={cn(
            'relative flex w-64 origin-(--transform-origin) text-balance rounded-lg border bg-popover not-dark:bg-clip-padding p-4 text-popover-foreground text-sm shadow-(shadow:--popover-shadow) transition-[scale,opacity] duration-normal ease-out data-ending-style:ease-in before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:scale-98 data-starting-style:scale-98 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            className,
          )}
          data-slot="preview-card-content"
          {...props}
        >
          {children}
        </PreviewCardPrimitive.Popup>
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  )
}

export {
  PreviewCardPrimitive,
  PreviewCard as HoverCard,
  PreviewCardTrigger as HoverCardTrigger,
  PreviewCardPopup as HoverCardContent,
}
