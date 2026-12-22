'use client'

import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog'
import type React from 'react'
import { cn } from '@tc96/utils'

export const AlertDialogCreateHandle: typeof AlertDialogPrimitive.createHandle =
  AlertDialogPrimitive.createHandle

/**
 * A modal dialog that waits for an answer before anything else on the page can be used. For an action that is destructive
 * or cannot be undone; a message that needs no answer is an `Alert`, and a form or a task belongs in a `Dialog`.
 * Always render an `AlertDialogTitle`, and put the safe answer first in the footer: focus lands on it when the dialog opens.
 */
export const AlertDialog: typeof AlertDialogPrimitive.Root =
  AlertDialogPrimitive.Root

export const AlertDialogPortal: typeof AlertDialogPrimitive.Portal =
  AlertDialogPrimitive.Portal

/** The element that opens the dialog; pass `render` to use your own button. */
export function AlertDialogTrigger(
  props: AlertDialogPrimitive.Trigger.Props,
): React.ReactElement {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

/** The dimmed, blurred layer behind the dialog. `AlertDialogPopup` already renders it. */
export function AlertDialogBackdrop({
  className,
  ...props
}: AlertDialogPrimitive.Backdrop.Props): React.ReactElement {
  return (
    <AlertDialogPrimitive.Backdrop
      className={cn(
        'fixed inset-0 z-overlay bg-black/32 backdrop-blur-sm transition-opacity duration-medium data-ending-style:opacity-0 data-starting-style:opacity-0 supports-[-webkit-touch-callout:none]:absolute',
        className,
      )}
      data-slot="alert-dialog-backdrop"
      {...props}
    />
  )
}

/** The fixed full-screen grid that centers the popup. `AlertDialogPopup` already renders it. */
export function AlertDialogViewport({
  className,
  ...props
}: AlertDialogPrimitive.Viewport.Props): React.ReactElement {
  return (
    <AlertDialogPrimitive.Viewport
      className={cn(
        'fixed inset-0 z-overlay grid grid-rows-[1fr_auto_3fr] justify-items-center p-4',
        className,
      )}
      data-slot="alert-dialog-viewport"
      {...props}
    />
  )
}

/**
 * The dialog itself, with `role="alertdialog"`, in a portal above a backdrop and inside a viewport, so one part brings the whole layer.
 * Labelled by `AlertDialogTitle`, described by `AlertDialogDescription`. At most 512px wide; a dialog opened over it hides it.
 */
export function AlertDialogPopup({
  className,
  bottomStickOnMobile = true,
  portalProps,
  ...props
}: AlertDialogPrimitive.Popup.Props & {
  /** Below `sm`, spans the full width and sits on the bottom edge. */
  bottomStickOnMobile?: boolean
  /** Props of the portal it renders, such as `container` or `keepMounted`. */
  portalProps?: AlertDialogPrimitive.Portal.Props
}): React.ReactElement {
  return (
    <AlertDialogPortal {...portalProps}>
      <AlertDialogBackdrop />
      <AlertDialogViewport
        className={cn(
          bottomStickOnMobile &&
            'max-sm:grid-rows-[1fr_auto] max-sm:p-0 max-sm:pt-12',
        )}
      >
        <AlertDialogPrimitive.Popup
          className={cn(
            'relative row-start-2 flex max-h-full min-h-0 w-full min-w-0 max-w-lg origin-center flex-col rounded-2xl border bg-popover not-dark:bg-clip-padding text-popover-foreground opacity-[calc(1-var(--nested-dialogs))] shadow-(shadow:--popover-shadow) transition-[scale,opacity,translate] duration-medium ease-out data-ending-style:ease-in will-change-transform before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] data-ending-style:opacity-0 data-starting-style:opacity-0 sm:scale-[calc(1-0.1*var(--nested-dialogs))] sm:data-ending-style:scale-98 sm:data-starting-style:scale-98 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            bottomStickOnMobile &&
              'max-sm:max-w-none max-sm:origin-bottom max-sm:rounded-none max-sm:border-x-0 max-sm:border-t max-sm:border-b-0 max-sm:data-ending-style:translate-y-4 max-sm:data-starting-style:translate-y-4 max-sm:before:hidden max-sm:before:rounded-none',
            className,
          )}
          data-slot="alert-dialog-popup"
          {...props}
        />
      </AlertDialogViewport>
    </AlertDialogPortal>
  )
}

/** The block that holds the title and the description: centered below `sm`, start-aligned from `sm` up. */
export function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'flex flex-col gap-2 p-6 text-center max-sm:pb-4 sm:text-left',
        className,
      )}
      data-slot="alert-dialog-header"
      {...props}
    />
  )
}

/** The row of answers. Below `sm` its children stack full width in reverse order; from `sm` up they line up at the end. */
export function AlertDialogFooter({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & {
  /** `default` adds a top border and a muted background; `bare` drops both. */
  variant?: 'default' | 'bare'
}): React.ReactElement {
  return (
    <div
      className={cn(
        'flex flex-col-reverse gap-2 px-6 sm:flex-row sm:justify-end sm:rounded-b-[calc(var(--radius-2xl)-1px)]',
        variant === 'default' && 'border-t bg-muted/72 py-4',
        variant === 'bare' && 'pb-6',
        className,
      )}
      data-slot="alert-dialog-footer"
      {...props}
    />
  )
}

/** The dialog's accessible name, in the heading font. */
export function AlertDialogTitle({
  className,
  ...props
}: AlertDialogPrimitive.Title.Props): React.ReactElement {
  return (
    <AlertDialogPrimitive.Title
      className={cn('font-bold font-heading text-xl leading-none', className)}
      data-slot="alert-dialog-title"
      {...props}
    />
  )
}

/** The supporting text in muted color; it is the dialog's accessible description. */
export function AlertDialogDescription({
  className,
  ...props
}: AlertDialogPrimitive.Description.Props): React.ReactElement {
  return (
    <AlertDialogPrimitive.Description
      className={cn('text-muted-foreground text-sm', className)}
      data-slot="alert-dialog-description"
      {...props}
    />
  )
}

/**
 * A button that closes the dialog; pass `render={<Button />}` to use the `Button`, and `onClick` to run the action before it closes.
 * A button that has to keep the dialog open while it works is a plain `Button` with a controlled `open`.
 */
export function AlertDialogClose(
  props: AlertDialogPrimitive.Close.Props,
): React.ReactElement {
  return (
    <AlertDialogPrimitive.Close data-slot="alert-dialog-close" {...props} />
  )
}

export {
  AlertDialogPrimitive,
  AlertDialogBackdrop as AlertDialogOverlay,
  AlertDialogPopup as AlertDialogContent,
}
