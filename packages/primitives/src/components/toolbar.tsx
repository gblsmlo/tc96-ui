'use client'

import { Toolbar as ToolbarPrimitive } from '@base-ui/react/toolbar'
import type React from 'react'
import { cn } from '@tc96/utils'

/** Controls that share one tab stop, in a row or, when `orientation="vertical"`, in a column: arrow keys move focus between them. Built on Base UI Toolbar. */
export function Toolbar({
  className,
  variant = 'default',
  ...props
}: ToolbarPrimitive.Root.Props & {
  /** `default` draws a card with a border, a background and its own padding; `plain` leaves the controls on the surface around them. */
  variant?: 'default' | 'plain'
}): React.ReactElement {
  return (
    <ToolbarPrimitive.Root
      className={cn(
        'relative flex gap-2 data-[orientation=vertical]:flex-col',
        variant === 'default' &&
          'rounded-xl border bg-card not-dark:bg-clip-padding p-1 text-card-foreground',
        className,
      )}
      data-slot="toolbar"
      {...props}
    />
  )
}

/** A button inside the toolbar, part of its keyboard navigation. Pass `render` to use a COSS `Button`. */
export function ToolbarButton({
  className,
  ...props
}: ToolbarPrimitive.Button.Props): React.ReactElement {
  return (
    <ToolbarPrimitive.Button
      className={cn(className)}
      data-slot="toolbar-button"
      {...props}
    />
  )
}

/** A link inside the toolbar, part of its keyboard navigation. */
export function ToolbarLink({
  className,
  ...props
}: ToolbarPrimitive.Link.Props): React.ReactElement {
  return (
    <ToolbarPrimitive.Link
      className={cn(className)}
      data-slot="toolbar-link"
      {...props}
    />
  )
}

/** A text input inside the toolbar, part of its keyboard navigation. */
export function ToolbarInput({
  className,
  ...props
}: ToolbarPrimitive.Input.Props): React.ReactElement {
  return (
    <ToolbarPrimitive.Input
      className={cn(className)}
      data-slot="toolbar-input"
      {...props}
    />
  )
}

/** Groups related controls in the direction of the toolbar; `disabled` applies to the whole group. */
export function ToolbarGroup({
  className,
  ...props
}: ToolbarPrimitive.Group.Props): React.ReactElement {
  return (
    <ToolbarPrimitive.Group
      className={cn(
        'flex items-center gap-1 data-[orientation=vertical]:flex-col',
        className,
      )}
      data-slot="toolbar-group"
      {...props}
    />
  )
}

/** A 1px divider between controls, vertical in a horizontal toolbar. */
export function ToolbarSeparator({
  className,
  ...props
}: ToolbarPrimitive.Separator.Props): React.ReactElement {
  return (
    <ToolbarPrimitive.Separator
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:my-0.5 data-[orientation=vertical]:my-1.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:not-[[class^='h-']]:not-[[class*='_h-']]:self-stretch",
        className,
      )}
      data-slot="toolbar-separator"
      {...props}
    />
  )
}

export { ToolbarPrimitive }
