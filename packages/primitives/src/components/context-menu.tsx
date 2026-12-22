'use client'

import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu'
import { CaretRightIcon } from '@phosphor-icons/react'
import type * as React from 'react'
import { cn } from '@tc96/utils'

/** Root of the context menu. Holds the open state; the menu opens on right click, or on a long press with touch, over `ContextMenuTrigger`. `disabled` leaves the browser menu in place. */
export const ContextMenu: typeof ContextMenuPrimitive.Root =
  ContextMenuPrimitive.Root

/** Portal that mounts the popup at the end of the document body. `ContextMenuPopup` already wraps its content in one. */
export const ContextMenuPortal: typeof ContextMenuPrimitive.Portal =
  ContextMenuPrimitive.Portal

/** The area that opens the menu: it takes the right click and keeps the browser menu from showing. Marks itself with `data-popup-open` while the menu is open. */
export function ContextMenuTrigger({
  className,
  children,
  ...props
}: ContextMenuPrimitive.Trigger.Props): React.ReactElement {
  return (
    <ContextMenuPrimitive.Trigger
      className={className}
      data-slot="context-menu-trigger"
      {...props}
    >
      {children}
    </ContextMenuPrimitive.Trigger>
  )
}

export interface ContextMenuPopupProps
  extends ContextMenuPrimitive.Popup.Props {
  /** Alignment of the menu against the pointer position. */
  align?: ContextMenuPrimitive.Positioner.Props['align']
  /** Gap in pixels between the pointer and the menu. */
  sideOffset?: ContextMenuPrimitive.Positioner.Props['sideOffset']
  /** Shift in pixels along the alignment axis. */
  alignOffset?: ContextMenuPrimitive.Positioner.Props['alignOffset']
  /** Side of the pointer the menu opens on. */
  side?: ContextMenuPrimitive.Positioner.Props['side']
  /** Element or ref to position against instead of the pointer position. */
  anchor?: ContextMenuPrimitive.Positioner.Props['anchor']
  /** Props for the portal that holds the popup, such as `container`. */
  portalProps?: ContextMenuPrimitive.Portal.Props
}

/** The floating menu with its portal and positioner: at least 160px wide, with `p-2` around a list that scrolls inside the available height. Arrow keys move through the items and `Escape` closes it. */
export function ContextMenuPopup({
  children,
  className,
  sideOffset = 4,
  align = 'center',
  alignOffset,
  side = 'bottom',
  anchor,
  portalProps,
  ...props
}: ContextMenuPopupProps): React.ReactElement {
  return (
    <ContextMenuPortal {...portalProps}>
      <ContextMenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-overlay"
        data-slot="context-menu-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <ContextMenuPrimitive.Popup
          className={cn(
            'relative flex min-w-40 origin-(--transform-origin) rounded-lg border bg-popover not-dark:bg-clip-padding shadow-(shadow:--popover-shadow) outline-none before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] focus:outline-none dark:before:shadow-[0_-1px_--theme(--color-white/6%)]',
            className,
          )}
          data-slot="context-menu-popup"
          {...props}
        >
          <div className="max-h-(--available-height) w-full overflow-y-auto p-2">
            {children}
          </div>
        </ContextMenuPrimitive.Popup>
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPortal>
  )
}

/** Groups related items; name it with a `ContextMenuGroupLabel`. */
export function ContextMenuGroup(
  props: ContextMenuPrimitive.Group.Props,
): React.ReactElement {
  return (
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  )
}

export interface ContextMenuItemProps extends ContextMenuPrimitive.Item.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean
  /** `destructive` colors the item for an action that removes or cannot be undone. */
  variant?: 'default' | 'destructive'
}

/** An action. Closes the menu on click unless `closeOnClick` is `false`. */
export function ContextMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: ContextMenuItemProps): React.ReactElement {
  return (
    <ContextMenuPrimitive.Item
      className={cn(
        "flex min-h-8 pointer-coarse:min-h-11 cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-inset:ps-8 sm:data-inset:ps-7.5 data-[variant=destructive]:text-destructive-foreground data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4 [&>svg]:pointer-events-none [&>svg]:-ms-0.5 [&>svg]:shrink-0",
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-item"
      data-variant={variant}
      {...props}
    />
  )
}

export interface ContextMenuLinkItemProps
  extends ContextMenuPrimitive.LinkItem.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean
  /** `destructive` colors the item for an action that removes or cannot be undone. */
  variant?: 'default' | 'destructive'
}

/** An item rendered as an anchor, for navigation. Closes the menu on click by default. */
export function ContextMenuLinkItem({
  className,
  inset,
  variant = 'default',
  closeOnClick = true,
  ...props
}: ContextMenuLinkItemProps): React.ReactElement {
  return (
    <ContextMenuPrimitive.LinkItem
      className={cn(
        "flex min-h-8 pointer-coarse:min-h-11 cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-inset:ps-8 sm:data-inset:ps-7.5 data-[variant=destructive]:text-destructive-foreground data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4 [&>svg]:pointer-events-none [&>svg]:-ms-0.5 [&>svg]:shrink-0",
        className,
      )}
      closeOnClick={closeOnClick}
      data-inset={inset}
      data-slot="context-menu-link-item"
      data-variant={variant}
      {...props}
    />
  )
}

export interface ContextMenuCheckboxItemProps
  extends ContextMenuPrimitive.CheckboxItem.Props {
  /** `default` shows a check mark after the label; `switch` shows a switch. */
  variant?: 'default' | 'switch'
}

/** A toggle item. The indicator sits in a trailing column after the label, and the menu stays open on click. */
export function ContextMenuCheckboxItem({
  className,
  children,
  checked,
  variant = 'default',
  ...props
}: ContextMenuCheckboxItemProps): React.ReactElement {
  return (
    <ContextMenuPrimitive.CheckboxItem
      checked={checked}
      className={cn(
        "grid min-h-8 pointer-coarse:min-h-11 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default items-center gap-2 rounded-sm py-1 ps-2 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        variant === 'switch'
          ? 'grid-cols-[1fr_auto] gap-4 pe-1.5'
          : 'grid-cols-[minmax(0,1fr)_.75rem] gap-4 pe-2.5',
        className,
      )}
      data-slot="context-menu-checkbox-item"
      {...props}
    >
      {variant === 'switch' ? (
        <>
          <span className="col-start-1 flex min-w-0 items-center gap-2">
            {children}
          </span>
          <ContextMenuPrimitive.CheckboxItemIndicator
            className="inset-shadow-[0_1px_--theme(--color-black/4%)] inline-flex h-[calc(var(--thumb-size)+2px)] w-[calc(var(--thumb-size)*2-2px)] shrink-0 items-center rounded-full p-px outline-none transition-[background-color,box-shadow] duration-normal [--thumb-size:--spacing(4)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-checked:bg-primary data-unchecked:bg-input data-disabled:opacity-64 sm:[--thumb-size:--spacing(3)]"
            keepMounted
          >
            <span className="pointer-events-none block aspect-square h-full in-[[data-slot=context-menu-checkbox-item][data-checked]]:origin-[var(--thumb-size)_50%] origin-left in-[[data-slot=context-menu-checkbox-item][data-checked]]:translate-x-[calc(var(--thumb-size)-4px)] in-[[data-slot=context-menu-checkbox-item]:active]:not-data-disabled:scale-x-110 in-[[data-slot=context-menu-checkbox-item]:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.10)] rounded-(--thumb-size) bg-background shadow-(shadow:--input-shadow) will-change-transform [transition:translate_.15s,border-radius_.15s,scale_.1s_.1s,transform-origin_.15s] rtl:in-[[data-slot=context-menu-checkbox-item][data-checked]]:origin-left rtl:origin-right rtl:in-[[data-slot=context-menu-checkbox-item][data-checked]]:-translate-x-[calc(var(--thumb-size)-4px)]" />
          </ContextMenuPrimitive.CheckboxItemIndicator>
        </>
      ) : (
        <>
          <span className="col-start-1 row-start-1 flex min-w-0 items-center gap-2">
            {children}
          </span>
          <ContextMenuPrimitive.CheckboxItemIndicator className="col-start-2 row-start-1 -me-0.5">
            <svg
              aria-hidden="true"
              fill="none"
              height="24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              width="24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
            </svg>
          </ContextMenuPrimitive.CheckboxItemIndicator>
        </>
      )}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

/** Holds the value of a set of `ContextMenuRadioItem`s. */
export function ContextMenuRadioGroup(
  props: ContextMenuPrimitive.RadioGroup.Props,
): React.ReactElement {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

/** A choice inside a `ContextMenuRadioGroup`, with its check mark after the label. */
export function ContextMenuRadioItem({
  className,
  children,
  ...props
}: ContextMenuPrimitive.RadioItem.Props): React.ReactElement {
  return (
    <ContextMenuPrimitive.RadioItem
      className={cn(
        "grid min-h-8 pointer-coarse:min-h-11 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default grid-cols-[minmax(0,1fr)_.75rem] items-center gap-4 rounded-sm py-1 ps-2 pe-2.5 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      data-slot="context-menu-radio-item"
      {...props}
    >
      <span className="col-start-1 row-start-1 flex min-w-0 items-center gap-2">
        {children}
      </span>
      <ContextMenuPrimitive.RadioItemIndicator className="col-start-2 row-start-1 -me-0.5">
        <svg
          aria-hidden="true"
          fill="none"
          height="24"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M5.252 12.7 10.2 18.63 18.748 5.37" />
        </svg>
      </ContextMenuPrimitive.RadioItemIndicator>
    </ContextMenuPrimitive.RadioItem>
  )
}

export interface ContextMenuGroupLabelProps
  extends ContextMenuPrimitive.GroupLabel.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean
}

/** The muted label that names a `ContextMenuGroup`. */
export function ContextMenuGroupLabel({
  className,
  inset,
  ...props
}: ContextMenuGroupLabelProps): React.ReactElement {
  return (
    <ContextMenuPrimitive.GroupLabel
      className={cn(
        'px-2 py-1.5 font-medium text-muted-foreground text-xs data-inset:ps-8 sm:data-inset:ps-7.5',
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-label"
      {...props}
    />
  )
}

/** A 1px line between groups of items. */
export function ContextMenuSeparator({
  className,
  ...props
}: ContextMenuPrimitive.Separator.Props): React.ReactElement {
  return (
    <ContextMenuPrimitive.Separator
      className={cn('mx-2 my-1 h-px bg-border', className)}
      data-slot="context-menu-separator"
      {...props}
    />
  )
}

/** The key combination of an item, pushed to the end. Hidden from assistive technology, so set `aria-keyshortcuts` on the item. */
export function ContextMenuShortcut({
  className,
  ...props
}: React.ComponentProps<'kbd'>): React.ReactElement {
  return (
    <kbd
      aria-hidden="true"
      className={cn(
        'ms-auto font-medium font-sans text-muted-foreground/72 text-xs tracking-widest',
        className,
      )}
      data-slot="context-menu-shortcut"
      {...props}
    />
  )
}

/** Root of a nested submenu; place a `ContextMenuSubTrigger` and a `ContextMenuSubPopup` inside it. */
export function ContextMenuSub(
  props: ContextMenuPrimitive.SubmenuRoot.Props,
): React.ReactElement {
  return (
    <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
  )
}

export interface ContextMenuSubTriggerProps
  extends ContextMenuPrimitive.SubmenuTrigger.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean
}

/** The item that opens a submenu, with a caret at the end. It opens on hover and with `ArrowRight`. */
export function ContextMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: ContextMenuSubTriggerProps): React.ReactElement {
  return (
    <ContextMenuPrimitive.SubmenuTrigger
      className={cn(
        "flex min-h-8 pointer-coarse:min-h-11 items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-popup-open:bg-accent data-inset:ps-8 sm:data-inset:ps-7.5 data-highlighted:text-accent-foreground data-popup-open:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&>svg:not(:last-child)]:-ms-0.5 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-sub-trigger"
      {...props}
    >
      {children}
      <CaretRightIcon
        aria-hidden="true"
        className="ms-auto -me-0.5 opacity-80"
      />
    </ContextMenuPrimitive.SubmenuTrigger>
  )
}

export interface ContextMenuSubPopupProps
  extends ContextMenuPrimitive.Popup.Props {
  /** Alignment of the submenu against its trigger. */
  align?: ContextMenuPrimitive.Positioner.Props['align']
  /** Gap in pixels between the trigger and the submenu. */
  sideOffset?: ContextMenuPrimitive.Positioner.Props['sideOffset']
  /** Shift in pixels along the alignment axis; `-5` by default when `align` is not `center`, so the first items line up. */
  alignOffset?: ContextMenuPrimitive.Positioner.Props['alignOffset']
}

/** The popup of a submenu: a `ContextMenuPopup` that opens on the inline end side of its trigger. */
export function ContextMenuSubPopup({
  className,
  sideOffset = 0,
  alignOffset,
  align = 'start',
  ...props
}: ContextMenuSubPopupProps): React.ReactElement {
  const defaultAlignOffset = align !== 'center' ? -5 : undefined

  return (
    <ContextMenuPopup
      align={align}
      alignOffset={alignOffset ?? defaultAlignOffset}
      className={className}
      data-slot="context-menu-sub-content"
      side="inline-end"
      sideOffset={sideOffset}
      {...props}
    />
  )
}

export { ContextMenuPrimitive }
