'use client'

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { XIcon } from '@phosphor-icons/react'
import type React from 'react'
import { cn } from '@tc96/utils'
import { usePrimitiveTexts } from '@tc96/primitives/lib/locale'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'

/** Creates a handle that links a `DialogTrigger` placed outside `Dialog` to its dialog. */
export const DialogCreateHandle: typeof DialogPrimitive.createHandle =
  DialogPrimitive.createHandle

/** Root of the dialog. Holds the open state and renders nothing itself; modal by default, so focus stays inside and the page behind is inert. */
export const Dialog: typeof DialogPrimitive.Root = DialogPrimitive.Root

/** Portal that mounts the popup at the end of the document body. `DialogPopup` already wraps its content in one. */
export const DialogPortal: typeof DialogPrimitive.Portal =
  DialogPrimitive.Portal

/** Element that opens the dialog. Takes `handle` to open a `Dialog` placed elsewhere. Marks itself with `data-popup-open` while the dialog is open. */
export function DialogTrigger(
  props: DialogPrimitive.Trigger.Props,
): React.ReactElement {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

/** Element that closes the dialog; `render` swaps it for a `Button`. */
export function DialogClose(
  props: DialogPrimitive.Close.Props,
): React.ReactElement {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

/** Dimmed, blurred layer behind the popup. `DialogPopup` renders it already. */
export function DialogBackdrop({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props): React.ReactElement {
  return (
    <DialogPrimitive.Backdrop
      className={cn(
        'fixed inset-0 z-overlay bg-black/32 backdrop-blur-sm transition-opacity duration-medium data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute',
        className,
      )}
      data-slot="dialog-backdrop"
      {...props}
    />
  )
}

/** Fixed layer that centers the popup in a three-row grid, so it sits at the top third of the screen. `DialogPopup` renders it already. */
export function DialogViewport({
  className,
  ...props
}: DialogPrimitive.Viewport.Props): React.ReactElement {
  return (
    <DialogPrimitive.Viewport
      className={cn(
        'fixed inset-0 z-overlay grid grid-rows-[1fr_auto_3fr] justify-items-center p-4',
        className,
      )}
      data-slot="dialog-viewport"
      {...props}
    />
  )
}

export interface DialogPopupProps extends DialogPrimitive.Popup.Props {
  /** Shows the ghost icon button that closes the dialog at the top end, labelled "Close" or with the text of the `LocaleProvider`. */
  showCloseButton?: boolean
  /** Below 640px, docks the popup to the bottom edge at full width with a top border; off keeps it floating with a margin. */
  bottomStickOnMobile?: boolean
  /** Props for the close button, such as a different `aria-label`. */
  closeProps?: DialogPrimitive.Close.Props
  /** Props for the portal that holds the popup, such as `container`. */
  portalProps?: DialogPrimitive.Portal.Props
}

/**
 * The dialog window with its backdrop and viewport. A flex column, so `DialogHeader`, `DialogPanel` and `DialogFooter` stack and only the panel scrolls.
 * Name it with a `DialogTitle` and describe it with a `DialogDescription`; focus lands on the first focusable part and returns to the trigger on close.
 */
export function DialogPopup({
  className,
  children,
  showCloseButton = true,
  bottomStickOnMobile = true,
  closeProps,
  portalProps,
  ...props
}: DialogPopupProps): React.ReactElement {
  const texts = usePrimitiveTexts()
  return (
    <DialogPortal {...portalProps}>
      <DialogBackdrop />
      <DialogViewport
        className={cn(
          bottomStickOnMobile &&
            'max-sm:grid-rows-[1fr_auto] max-sm:p-0 max-sm:pt-12',
        )}
      >
        <DialogPrimitive.Popup
          className={cn(
            'relative row-start-2 flex max-h-full min-h-0 w-full min-w-0 max-w-lg origin-center flex-col rounded-2xl border bg-popover not-dark:bg-clip-padding text-popover-foreground opacity-[calc(1-var(--nested-dialogs))] shadow-(shadow:--popover-shadow) outline-none transition-[scale,opacity,translate] duration-medium ease-out data-ending-style:ease-in will-change-transform before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-opacity sm:scale-[calc(1-0.1*var(--nested-dialogs))] motion-safe:sm:data-ending-style:scale-98 motion-safe:sm:data-starting-style:scale-98 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            bottomStickOnMobile &&
              'max-sm:max-w-none max-sm:origin-bottom max-sm:rounded-none max-sm:border-x-0 max-sm:border-t max-sm:border-b-0 motion-safe:max-sm:data-ending-style:translate-y-4 motion-safe:max-sm:data-starting-style:translate-y-4 max-sm:before:hidden max-sm:before:rounded-none',
            className,
          )}
          data-slot="dialog-popup"
          {...props}
        >
          {children}
          {showCloseButton && (
            <DialogPrimitive.Close
              aria-label={texts.close}
              className="absolute end-2 top-2"
              render={<Button size="icon" variant="ghost" />}
              {...closeProps}
            >
              <XIcon aria-hidden="true" />
            </DialogPrimitive.Close>
          )}
        </DialogPrimitive.Popup>
      </DialogViewport>
    </DialogPortal>
  )
}

/** Title and description block at the top of the popup, in a column with `gap-2`. */
export function DialogHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col gap-2 p-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pb-3 max-sm:pb-4',
      className,
    ),
    'data-slot': 'dialog-header',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

export interface DialogFooterProps extends useRender.ComponentProps<'div'> {
  /** `default` adds a top border, a muted background and its own vertical padding; `bare` leaves the footer on the popup background. */
  variant?: 'default' | 'bare'
}

/** Action row at the bottom of the popup: reversed column on mobile, end-aligned row from 640px. */
export function DialogFooter({
  className,
  variant = 'default',
  render,
  ...props
}: DialogFooterProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'flex flex-col-reverse gap-2 px-6 sm:flex-row sm:justify-end sm:rounded-b-[calc(var(--radius-2xl)-1px)]',
      variant === 'default' && 'border-t bg-muted/72 py-4',
      variant === 'bare' &&
        'in-[[data-slot=dialog-popup]:has([data-slot=dialog-panel])]:pt-3 pt-4 pb-6',
      className,
    ),
    'data-slot': 'dialog-footer',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}

/** The heading that names the dialog for assistive technology. */
export function DialogTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props): React.ReactElement {
  return (
    <DialogPrimitive.Title
      className={cn('font-bold font-heading text-xl leading-none', className)}
      data-slot="dialog-title"
      {...props}
    />
  )
}

/** Muted text that describes the dialog; announced as its accessible description. */
export function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props): React.ReactElement {
  return (
    <DialogPrimitive.Description
      className={cn('text-muted-foreground text-sm', className)}
      data-slot="dialog-description"
      {...props}
    />
  )
}

export interface DialogPanelProps extends useRender.ComponentProps<'div'> {
  /** Fades the edges where content overflows the scroll area. */
  scrollFade?: boolean
}

/** Scrollable body between the header and the footer; the popup never grows past the viewport, so long content scrolls here. */
export function DialogPanel({
  className,
  scrollFade = true,
  render,
  ...props
}: DialogPanelProps): React.ReactElement {
  const defaultProps = {
    className: cn(
      'p-6 in-[[data-slot=dialog-popup]:has([data-slot=dialog-header])]:pt-1 in-[[data-slot=dialog-popup]:has([data-slot=dialog-footer]:not(.border-t))]:pb-1',
      className,
    ),
    'data-slot': 'dialog-panel',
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
  DialogPrimitive,
  DialogBackdrop as DialogOverlay,
  DialogPopup as DialogContent,
}
