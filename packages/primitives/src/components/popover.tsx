"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type React from "react";
import { cn } from "@tc96/utils";

/** Creates a handle that links `PopoverTrigger`s placed outside `Popover` to it, optionally carrying a typed payload per trigger. */
export const PopoverCreateHandle: typeof PopoverPrimitive.createHandle =
  PopoverPrimitive.createHandle;

/** Root of the popover. Holds the open state and renders nothing itself; non-modal by default, so the page stays interactive. */
export const Popover: typeof PopoverPrimitive.Root = PopoverPrimitive.Root;

/** Element that opens and closes the popover. Gets `aria-haspopup="dialog"` and `aria-expanded`; `openOnHover` also opens it on hover. */
export function PopoverTrigger({
  className,
  children,
  ...props
}: PopoverPrimitive.Trigger.Props): React.ReactElement {
  return (
    <PopoverPrimitive.Trigger
      className={className}
      data-slot="popover-trigger"
      {...props}
    >
      {children}
    </PopoverPrimitive.Trigger>
  );
}

export interface PopoverPopupProps extends PopoverPrimitive.Popup.Props {
  /** Props for the portal that holds the popup, such as `container`. */
  portalProps?: PopoverPrimitive.Portal.Props;
  /** Side of the trigger the popup opens on. */
  side?: PopoverPrimitive.Positioner.Props["side"];
  /** Alignment of the popup against the trigger along the side's edge. */
  align?: PopoverPrimitive.Positioner.Props["align"];
  /** Gap in pixels between the trigger and the popup. */
  sideOffset?: PopoverPrimitive.Positioner.Props["sideOffset"];
  /** Shift in pixels along the alignment axis. */
  alignOffset?: PopoverPrimitive.Positioner.Props["alignOffset"];
  /** Renders the compact tooltip look: fit-content width, small text and a smaller radius. */
  tooltipStyle?: boolean;
  /** Element or ref to position against instead of the trigger. */
  anchor?: PopoverPrimitive.Positioner.Props["anchor"];
}

/**
 * The floating panel with its portal, positioner and scrolling viewport; it scrolls inside the available height.
 * Name it with a `PopoverTitle`, or pass `aria-label` when there is no title.
 */
export function PopoverPopup({
  children,
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  alignOffset = 0,
  tooltipStyle = false,
  anchor,
  portalProps,
  ...props
}: PopoverPopupProps): React.ReactElement {
  return (
    <PopoverPrimitive.Portal {...portalProps}>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom,transform] data-instant:transition-none"
        data-slot="popover-positioner"
        side={side}
        sideOffset={sideOffset}
      >
        <PopoverPrimitive.Popup
          className={cn(
            "relative flex h-(--popup-height,auto) w-(--popup-width,auto) origin-(--transform-origin) rounded-lg border bg-popover not-dark:bg-clip-padding text-popover-foreground shadow-(shadow:--popover-shadow) outline-none transition-[width,height,scale,opacity] before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] has-data-[slot=calendar]:rounded-xl has-data-[slot=calendar]:before:rounded-[calc(var(--radius-xl)-1px)] data-starting-style:scale-98 data-starting-style:opacity-0 dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
            tooltipStyle &&
              "w-fit text-balance rounded-md text-xs shadow-(shadow:--popover-shadow) before:rounded-[calc(var(--radius-md)-1px)]",
            className,
          )}
          data-slot="popover-popup"
          {...props}
        >
          <PopoverPrimitive.Viewport
            className={cn(
              "relative size-full max-h-(--available-height) overflow-clip px-(--viewport-inline-padding) py-4 [--viewport-inline-padding:--spacing(4)] has-data-[slot=calendar]:p-2 data-instant:transition-none **:data-current:data-ending-style:opacity-0 **:data-current:data-starting-style:opacity-0 **:data-previous:data-ending-style:opacity-0 **:data-previous:data-starting-style:opacity-0 **:data-current:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-previous:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding)-2px)] **:data-current:opacity-100 **:data-previous:opacity-100 **:data-current:transition-opacity **:data-previous:transition-opacity",
              tooltipStyle
                ? "py-1 [--viewport-inline-padding:--spacing(2)]"
                : "not-data-transitioning:overflow-y-auto",
            )}
            data-slot="popover-viewport"
          >
            {children}
          </PopoverPrimitive.Viewport>
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

/** Element that closes the popover; give an icon-only one an `aria-label`. */
export function PopoverClose({
  ...props
}: PopoverPrimitive.Close.Props): React.ReactElement {
  return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

/** Heading that names the popup for assistive technology. */
export function PopoverTitle({
  className,
  ...props
}: PopoverPrimitive.Title.Props): React.ReactElement {
  return (
    <PopoverPrimitive.Title
      className={cn("font-semibold text-lg leading-none", className)}
      data-slot="popover-title"
      {...props}
    />
  );
}

/** Muted text that describes the popup; announced as its accessible description. */
export function PopoverDescription({
  className,
  ...props
}: PopoverPrimitive.Description.Props): React.ReactElement {
  return (
    <PopoverPrimitive.Description
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="popover-description"
      {...props}
    />
  );
}

export { PopoverPrimitive, PopoverPopup as PopoverContent };
