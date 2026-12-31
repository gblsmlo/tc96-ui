'use client'

import { Dialog as SheetPrimitive } from '@base-ui/react/dialog'
import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { XIcon } from '@phosphor-icons/react'
import type React from 'react'
import { cn } from '@tc96/utils'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'

/** Creates a handle that links a `SheetTrigger` placed outside `Sheet` to its sheet. */
export const SheetCreateHandle: typeof SheetPrimitive.createHandle =
  SheetPrimitive.createHandle

/** Root of a panel that slides in from an edge of the viewport. Holds the open state, controlled or not; renders no element. Opens as a modal dialog. */
export const Sheet: typeof SheetPrimitive.Root = SheetPrimitive.Root

/** Portal that mounts the sheet parts outside the current tree. `SheetPopup` already wraps itself in one. */
export const SheetPortal: typeof SheetPrimitive.Portal = SheetPrimitive.Portal

/** The button that opens the sheet. Pass `handle` to detach it from `Sheet` and place it anywhere. */
export function SheetTrigger(
  props: SheetPrimitive.Trigger.Props,
): React.ReactElement {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

/** A button that closes the sheet. Use `render` to show it as a `Button`. */
export function SheetClose(
  props: SheetPrimitive.Close.Props,
): React.ReactElement {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

/** The dimmed, blurred layer behind the sheet. `SheetPopup` renders it. */
export function SheetBackdrop({
  className,
  ...props
}: SheetPrimitive.Backdrop.Props): React.ReactElement {
  return (
    <SheetPrimitive.Backdrop
      className={cn(
        'fixed inset-0 z-overlay bg-black/32 backdrop-blur-sm transition-opacity duration-medium data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute',
        className,
      )}
      data-slot="sheet-backdrop"
      {...props}
    />
  )
}

export type SheetSide = 'right' | 'left' | 'top' | 'bottom'

export type SheetVariant = 'default' | 'inset'

export interface SheetViewportProps extends SheetPrimitive.Viewport.Props {
  /** The edge the popup is pinned to. Sets the grid or flex placement of the popup. */
  side?: SheetSide
  /** `"inset"` adds a 16px gap around the popup from 640px up. */
  variant?: SheetVariant
}

/** The fixed layer that holds the popup and places it on its `side`. `SheetPopup` renders it. */
export function SheetViewport({
  className,
  side,
  variant = 'default',
  ...props
}: SheetViewportProps): React.ReactElement {
  return (
    <SheetPrimitive.Viewport
      className={cn(
        'fixed inset-0 z-overlay grid',
        side === 'bottom' && 'grid grid-rows-[1fr_auto] pt-12',
        side === 'top' && 'grid grid-rows-[auto_1fr] pb-12',
        side === 'left' && 'flex justify-start',
        side === 'right' && 'flex justify-end',
        variant === 'inset' && 'sm:p-4',
        className,
      )}
      data-slot="sheet-viewport"
      {...props}
    />
  )
}

export interface SheetPopupProps extends SheetPrimitive.Popup.Props {
  /** Shows the close button at the top end, labelled "Close" or with the text of the `LocaleProvider`. */
  showCloseButton?: boolean
  /**
   * The edge the sheet opens from. `right` and `left` span the full height at up to 448px wide, leaving 48px of page visible on mobile. `top` and `bottom` span the full width and stop 48px short of the opposite edge.
   */
  side?: SheetSide
  /** `"inset"` floats the popup 16px from the edges with rounded corners from 640px up; below that it stays flush. */
  variant?: SheetVariant
  /** Props for the close button, such as `aria-label`. */
  closeProps?: SheetPrimitive.Close.Props
  /** Props for the portal the popup renders into. */
  portalProps?: SheetPrimitive.Portal.Props
}

/**
 * The sheet itself: a portal with the backdrop, the viewport and a popup that slides in from `side`.
 * A flex column that takes `SheetHeader`, `SheetPanel` and `SheetFooter`, with the panel scrolling while the header and footer stay in place.
 * Named by `SheetTitle` and described by `SheetDescription`; focus stays inside and returns to the trigger on close.
 */
export function SheetPopup({
  className,
  children,
  showCloseButton = true,
  side = 'right',
  variant = 'default',
  closeProps,
  portalProps,
  ...props
}: SheetPopupProps): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <SheetPortal {...portalProps}>
      <SheetBackdrop />
      <SheetViewport side={side} variant={variant}>
        <SheetPrimitive.Popup
          className={cn(
            'relative flex max-h-full min-h-0 w-full min-w-0 flex-col bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-(shadow:--popover-shadow) transition-[opacity,translate] duration-medium ease-out data-ending-style:ease-in will-change-transform before:pointer-events-none before:absolute before:inset-0 before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:opacity-0 data-starting-style:opacity-0 max-sm:before:hidden dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            side === 'bottom' &&
              'row-start-2 border-t data-ending-style:translate-y-8 data-starting-style:translate-y-8',
            side === 'top' &&
              'border-b data-ending-style:-translate-y-8 data-starting-style:-translate-y-8',
            side === 'left' &&
              'w-[calc(100%-(--spacing(12)))] max-w-md border-e data-ending-style:-translate-x-8 data-starting-style:-translate-x-8',
            side === 'right' &&
              'col-start-2 w-[calc(100%-(--spacing(12)))] max-w-md border-s data-ending-style:translate-x-8 data-starting-style:translate-x-8',
            variant === 'inset' &&
              'before:hidden sm:rounded-2xl sm:border sm:before:rounded-[calc(var(--radius-2xl)-1px)] sm:**:data-[slot=sheet-footer]:rounded-b-[calc(var(--radius-2xl)-1px)]',
            className,
          )}
          data-slot="sheet-popup"
          {...props}
        >
          {children}
          {showCloseButton && (
            <SheetPrimitive.Close
              aria-label={texts.close}
              className="absolute end-2 top-2"
              data-slot="sheet-close-button"
              render={<Button size="icon" variant="ghost" />}
              {...closeProps}
            >
              <XIcon aria-hidden="true" />
            </SheetPrimitive.Close>
          )}
        </SheetPrimitive.Popup>
      </SheetViewport>
    </SheetPortal>
  )
}

/** Stacks the title and the description above the panel, with 24px of padding, widened at the end to clear the close button when `SheetPopup` shows it. Renders a `div`; change it with `render`. */
export function SheetHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col gap-2 p-6 in-[[data-slot=sheet-popup]:has([data-slot=sheet-panel])]:pb-3 in-[[data-slot=sheet-popup]:has(>[data-slot=sheet-close-button])]:pe-12 max-sm:pb-4',
      className,
    ),
    'data-slot': 'sheet-header',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

export interface SheetFooterProps extends useRender.ComponentProps<'div'> {
  /** `"default"` draws a top border on a muted background; `"bare"` leaves the footer without either. */
  variant?: 'default' | 'bare'
}

/** The actions row, pinned to the bottom of the popup. Stacked in reverse order on mobile, in a row ending at the right from 640px up. Renders a `div`; change it with `render`. */
export function SheetFooter({
  className,
  variant = 'default',
  render,
  ...props
}: SheetFooterProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col-reverse gap-2 px-6 sm:flex-row sm:justify-end',
      variant === 'default' && 'border-t bg-muted/72 py-4',
      variant === 'bare' &&
        'in-[[data-slot=sheet-popup]:has([data-slot=sheet-panel])]:pt-3 pt-4 pb-6',
      className,
    ),
    'data-slot': 'sheet-footer',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The heading that names the sheet for assistive technology. */
export function SheetTitle({
  className,
  ...props
}: SheetPrimitive.Title.Props): React.ReactElement {
  return (
    <SheetPrimitive.Title
      className={cn('font-bold font-heading text-xl leading-none', className)}
      data-slot="sheet-title"
      {...props}
    />
  )
}

/** Supporting text that describes the sheet for assistive technology. */
export function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props): React.ReactElement {
  return (
    <SheetPrimitive.Description
      className={cn('text-muted-foreground text-sm', className)}
      data-slot="sheet-description"
      {...props}
    />
  )
}

export interface SheetPanelProps extends useRender.ComponentProps<'div'> {
  /** Fades the edge of the panel that has more content to scroll to. */
  scrollFade?: boolean
}

/** The scrolling body between the header and the footer. Wraps its content in a `ScrollArea`, so only the panel scrolls. */
export function SheetPanel({
  className,
  scrollFade = true,
  render,
  ...props
}: SheetPanelProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'p-6 in-[[data-slot=sheet-popup]:has([data-slot=sheet-header])]:pt-1 in-[[data-slot=sheet-popup]:has([data-slot=sheet-footer]:not(.border-t))]:pb-1',
      className,
    ),
    'data-slot': 'sheet-panel',
  }

  return (
    <ScrollArea overscrollContain scrollFade={scrollFade}>
      {useRender({
        defaultTagName: 'div',
        props: mergeProps<'div'>(defaultProps, props),
        render,
      })}
    </ScrollArea>
  )
}

export {
  SheetPrimitive,
  SheetBackdrop as SheetOverlay,
  SheetPopup as SheetContent,
}
