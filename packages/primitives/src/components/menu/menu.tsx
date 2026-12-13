"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { CaretRightIcon } from "@phosphor-icons/react";
import type * as React from "react";
import { cn } from "@tc96/utils";

/** Creates a handle that links a `MenuTrigger` placed outside `Menu` to it, so one menu can serve a trigger rendered elsewhere. */
export const MenuCreateHandle: typeof MenuPrimitive.createHandle =
  MenuPrimitive.createHandle;

/** Root of the menu. Holds the open state and renders nothing itself; also exported as `DropdownMenu`. */
export const Menu: typeof MenuPrimitive.Root = MenuPrimitive.Root;

/** Portal that mounts the popup at the end of the document body. `MenuPopup` already wraps its content in one. */
export const MenuPortal: typeof MenuPrimitive.Portal = MenuPrimitive.Portal;

/** Element that opens the menu on press, or on hover with `openOnHover`. Gets `aria-haspopup="menu"` and `aria-expanded`, and `data-popup-open` while open. */
export function MenuTrigger({
  className,
  children,
  ...props
}: MenuPrimitive.Trigger.Props): React.ReactElement {
  return (
    <MenuPrimitive.Trigger
      className={className}
      data-slot="menu-trigger"
      {...props}
    >
      {children}
    </MenuPrimitive.Trigger>
  );
}

export interface MenuPopupProps extends MenuPrimitive.Popup.Props {
  /** Alignment of the menu against the trigger along the side's edge. */
  align?: MenuPrimitive.Positioner.Props["align"];
  /** Gap in pixels between the trigger and the menu. */
  sideOffset?: MenuPrimitive.Positioner.Props["sideOffset"];
  /** Shift in pixels along the alignment axis. */
  alignOffset?: MenuPrimitive.Positioner.Props["alignOffset"];
  /** Side of the trigger the menu opens on. */
  side?: MenuPrimitive.Positioner.Props["side"];
  /** Element or ref to position against instead of the trigger. */
  anchor?: MenuPrimitive.Positioner.Props["anchor"];
  /** Props for the portal that holds the popup, such as `container`. */
  portalProps?: MenuPrimitive.Portal.Props;
}

/** The floating menu with its portal and positioner: at least 160px wide, with `p-2` around a list that scrolls inside the available height. Arrow keys move through the items, typing jumps to one, `Escape` closes it and focus returns to the trigger. */
export function MenuPopup({
  children,
  className,
  sideOffset = 4,
  align = "center",
  alignOffset,
  side = "bottom",
  anchor,
  portalProps,
  ...props
}: MenuPopupProps): React.ReactElement {
  return (
    <MenuPortal {...portalProps}>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-50"
        data-slot="menu-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPrimitive.Popup
          className={cn(
            "relative flex min-w-40 origin-(--transform-origin) rounded-lg border bg-popover not-dark:bg-clip-padding shadow-(shadow:--popover-shadow) outline-none before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] focus:outline-none dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
            className,
          )}
          data-slot="menu-popup"
          {...props}
        >
          <div className="max-h-(--available-height) w-full overflow-y-auto p-2">
            {children}
          </div>
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPortal>
  );
}

/** Groups related items; name it with a `MenuGroupLabel`. */
export function MenuGroup(
  props: MenuPrimitive.Group.Props,
): React.ReactElement {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
}

export interface MenuItemProps extends MenuPrimitive.Item.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean;
  /** `destructive` colors the item for an action that removes or cannot be undone. */
  variant?: "default" | "destructive";
}

/** An action. Closes the menu on click unless `closeOnClick` is `false`; a disabled item ignores the pointer, so say why inside the item. */
export function MenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: MenuItemProps): React.ReactElement {
  return (
    <MenuPrimitive.Item
      className={cn(
        "flex min-h-8 pointer-coarse:min-h-11 cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-inset:ps-8 sm:data-inset:ps-7.5 data-[variant=destructive]:text-destructive-foreground data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4 [&>svg]:pointer-events-none [&>svg]:-ms-0.5 [&>svg]:shrink-0",
        className,
      )}
      data-inset={inset}
      data-slot="menu-item"
      data-variant={variant}
      {...props}
    />
  );
}

export interface MenuLinkItemProps extends MenuPrimitive.LinkItem.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean;
  /** `destructive` colors the item for an action that removes or cannot be undone. */
  variant?: "default" | "destructive";
}

/** An item rendered as an anchor, for navigation. Closes the menu on click by default. */
export function MenuLinkItem({
  className,
  inset,
  variant = "default",
  closeOnClick = true,
  ...props
}: MenuLinkItemProps): React.ReactElement {
  return (
    <MenuPrimitive.LinkItem
      className={cn(
        "flex min-h-8 pointer-coarse:min-h-11 cursor-default select-none items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-inset:ps-8 sm:data-inset:ps-7.5 data-[variant=destructive]:text-destructive-foreground data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4 [&>svg]:pointer-events-none [&>svg]:-ms-0.5 [&>svg]:shrink-0",
        className,
      )}
      closeOnClick={closeOnClick}
      data-inset={inset}
      data-slot="menu-link-item"
      data-variant={variant}
      {...props}
    />
  );
}

export interface MenuCheckboxItemProps
  extends MenuPrimitive.CheckboxItem.Props {
  /** `default` shows a check mark after the label; `switch` shows a switch. */
  variant?: "default" | "switch";
}

/** A toggle item. The indicator sits in a trailing column after the label, and the menu stays open on click. */
export function MenuCheckboxItem({
  className,
  children,
  checked,
  variant = "default",
  ...props
}: MenuCheckboxItemProps): React.ReactElement {
  return (
    <MenuPrimitive.CheckboxItem
      checked={checked}
      className={cn(
        "grid min-h-8 pointer-coarse:min-h-11 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default items-center gap-2 rounded-sm py-1 ps-2 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        variant === "switch"
          ? "grid-cols-[minmax(0,1fr)_auto] gap-4 pe-1.5"
          : "grid-cols-[minmax(0,1fr)_.75rem] gap-4 pe-2.5",
        className,
      )}
      data-slot="menu-checkbox-item"
      {...props}
    >
      {variant === "switch" ? (
        <>
          <span className="col-start-1 flex min-w-0 items-center gap-2 [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg]:-ms-0.5">
            {children}
          </span>
          <MenuPrimitive.CheckboxItemIndicator
            className="inset-shadow-[0_1px_--theme(--color-black/4%)] inline-flex h-[calc(var(--thumb-size)+2px)] w-[calc(var(--thumb-size)*2-2px)] shrink-0 items-center rounded-full p-px outline-none transition-[background-color,box-shadow] duration-200 [--thumb-size:--spacing(4)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-checked:bg-primary data-unchecked:bg-input data-disabled:opacity-64 sm:[--thumb-size:--spacing(3)]"
            keepMounted
          >
            <span className="pointer-events-none block aspect-square h-full in-[[data-slot=menu-checkbox-item][data-checked]]:origin-[var(--thumb-size)_50%] origin-left in-[[data-slot=menu-checkbox-item][data-checked]]:translate-x-[calc(var(--thumb-size)-4px)] in-[[data-slot=menu-checkbox-item]:active]:not-data-disabled:scale-x-110 in-[[data-slot=menu-checkbox-item]:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.10)] rounded-(--thumb-size) bg-background shadow-(shadow:--input-shadow) will-change-transform [transition:translate_.15s,border-radius_.15s,scale_.1s_.1s,transform-origin_.15s] rtl:in-[[data-slot=menu-checkbox-item][data-checked]]:origin-left rtl:origin-right rtl:in-[[data-slot=menu-checkbox-item][data-checked]]:-translate-x-[calc(var(--thumb-size)-4px)]" />
          </MenuPrimitive.CheckboxItemIndicator>
        </>
      ) : (
        <>
          <span className="col-start-1 row-start-1 flex min-w-0 items-center gap-2 [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg]:-ms-0.5">
            {children}
          </span>
          <MenuPrimitive.CheckboxItemIndicator className="col-start-2 row-start-1 -me-0.5">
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
          </MenuPrimitive.CheckboxItemIndicator>
        </>
      )}
    </MenuPrimitive.CheckboxItem>
  );
}

/** Holds the value of a set of `MenuRadioItem`s. */
export function MenuRadioGroup(
  props: MenuPrimitive.RadioGroup.Props,
): React.ReactElement {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
}

/** A choice inside a `MenuRadioGroup`, with its check mark after the label. */
export function MenuRadioItem({
  className,
  children,
  ...props
}: MenuPrimitive.RadioItem.Props): React.ReactElement {
  return (
    <MenuPrimitive.RadioItem
      className={cn(
        "grid min-h-8 pointer-coarse:min-h-11 in-data-[side=none]:min-w-[calc(var(--anchor-width)+1.25rem)] cursor-default grid-cols-[minmax(0,1fr)_.75rem] items-center gap-4 rounded-sm py-1 ps-2 pe-2.5 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      data-slot="menu-radio-item"
      {...props}
    >
      <span className="col-start-1 row-start-1 flex min-w-0 items-center gap-2 [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg]:-ms-0.5">
            {children}
          </span>
      <MenuPrimitive.RadioItemIndicator className="col-start-2 row-start-1 -me-0.5">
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
      </MenuPrimitive.RadioItemIndicator>
    </MenuPrimitive.RadioItem>
  );
}

export interface MenuGroupLabelProps extends MenuPrimitive.GroupLabel.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean;
}

/** The muted label that names a `MenuGroup`. */
export function MenuGroupLabel({
  className,
  inset,
  ...props
}: MenuGroupLabelProps): React.ReactElement {
  return (
    <MenuPrimitive.GroupLabel
      className={cn(
        "px-2 py-1.5 font-medium text-muted-foreground text-xs data-inset:ps-8 sm:data-inset:ps-7.5",
        className,
      )}
      data-inset={inset}
      data-slot="menu-label"
      {...props}
    />
  );
}

/** A 1px line between groups of items. */
export function MenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props): React.ReactElement {
  return (
    <MenuPrimitive.Separator
      className={cn("mx-2 my-1 h-px bg-border", className)}
      data-slot="menu-separator"
      {...props}
    />
  );
}

/** The key combination of an item, pushed to the end. Hidden from assistive technology, so set `aria-keyshortcuts` on the item. */
export function MenuShortcut({
  className,
  ...props
}: React.ComponentProps<"kbd">): React.ReactElement {
  return (
    <kbd
      aria-hidden="true"
      className={cn(
        "ms-auto font-medium font-sans text-muted-foreground/72 text-xs tracking-widest",
        className,
      )}
      data-slot="menu-shortcut"
      {...props}
    />
  );
}

/** Root of a nested submenu; place a `MenuSubTrigger` and a `MenuSubPopup` inside it. */
export function MenuSub(
  props: MenuPrimitive.SubmenuRoot.Props,
): React.ReactElement {
  return <MenuPrimitive.SubmenuRoot data-slot="menu-sub" {...props} />;
}

export interface MenuSubTriggerProps
  extends MenuPrimitive.SubmenuTrigger.Props {
  /** Indents the label to line up with items that start with an icon. */
  inset?: boolean;
}

/** The item that opens a submenu, with a caret at the end. It opens on hover and with `ArrowRight`. */
export function MenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuSubTriggerProps): React.ReactElement {
  return (
    <MenuPrimitive.SubmenuTrigger
      className={cn(
        "flex min-h-8 pointer-coarse:min-h-11 items-center gap-2 rounded-sm px-2 py-1 text-base text-foreground outline-none data-disabled:pointer-events-none data-highlighted:bg-accent data-popup-open:bg-accent data-inset:ps-8 sm:data-inset:ps-7.5 data-highlighted:text-accent-foreground data-popup-open:text-accent-foreground data-disabled:opacity-64 sm:min-h-7 sm:text-sm [&>svg:not(:last-child)]:-ms-0.5 [&>svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
        className,
      )}
      data-inset={inset}
      data-slot="menu-sub-trigger"
      {...props}
    >
      {children}
      <CaretRightIcon aria-hidden="true" className="ms-auto -me-0.5 opacity-80" />
    </MenuPrimitive.SubmenuTrigger>
  );
}

export interface MenuSubPopupProps extends MenuPrimitive.Popup.Props {
  /** Alignment of the submenu against its trigger. */
  align?: MenuPrimitive.Positioner.Props["align"];
  /** Gap in pixels between the trigger and the submenu. */
  sideOffset?: MenuPrimitive.Positioner.Props["sideOffset"];
  /** Shift in pixels along the alignment axis; `-9` by default when `align` is not `center` (the popup's 8px padding plus its 1px border), so the first item lines up with the trigger. */
  alignOffset?: MenuPrimitive.Positioner.Props["alignOffset"];
}

/** The popup of a submenu: a `MenuPopup` that opens on the inline end side of its trigger. */
export function MenuSubPopup({
  className,
  sideOffset = 0,
  alignOffset,
  align = "start",
  ...props
}: MenuSubPopupProps): React.ReactElement {
  const defaultAlignOffset = align !== "center" ? -9 : undefined;

  return (
    <MenuPopup
      align={align}
      alignOffset={alignOffset ?? defaultAlignOffset}
      className={className}
      data-slot="menu-sub-content"
      side="inline-end"
      sideOffset={sideOffset}
      {...props}
    />
  );
}

export {
  MenuPrimitive,
  MenuCreateHandle as DropdownMenuCreateHandle,
  Menu as DropdownMenu,
  MenuPortal as DropdownMenuPortal,
  MenuTrigger as DropdownMenuTrigger,
  MenuPopup as DropdownMenuContent,
  MenuGroup as DropdownMenuGroup,
  MenuItem as DropdownMenuItem,
  MenuCheckboxItem as DropdownMenuCheckboxItem,
  MenuRadioGroup as DropdownMenuRadioGroup,
  MenuRadioItem as DropdownMenuRadioItem,
  MenuGroupLabel as DropdownMenuLabel,
  MenuSeparator as DropdownMenuSeparator,
  MenuShortcut as DropdownMenuShortcut,
  MenuSub as DropdownMenuSub,
  MenuSubTrigger as DropdownMenuSubTrigger,
  MenuSubPopup as DropdownMenuSubContent,
};
