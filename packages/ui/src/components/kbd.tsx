import type * as React from "react";
import { cn } from "@tc96/utils";

/**
 * One key, rendered as a `kbd`: a key name or an icon centered on a `muted` background. It is 20px high and at least 20px wide, ignores the pointer and is left out of a text selection.
 *
 * When a control already performs the shortcut, hide the hint with `aria-hidden="true"` and set `aria-keyshortcuts` on the control. A key drawn only by an icon needs `role="img"` and an `aria-label` on the icon. On a filled surface pass that surface's color pair through `className`.
 */
export function Kbd({
  className,
  ...props
}: React.ComponentProps<"kbd">): React.ReactElement {
  return (
    <kbd
      className={cn(
        "pointer-events-none inline-flex h-5 min-w-5 select-none items-center justify-center gap-1 rounded-[.25rem] bg-muted px-1 font-medium font-sans text-muted-foreground text-xs [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      data-slot="kbd"
      {...props}
    />
  );
}

/**
 * A combination of keys, rendered as a `kbd` that lays its `Kbd` children out in a row. It has no look of its own.
 */
export function KbdGroup({
  className,
  ...props
}: React.ComponentProps<"kbd">): React.ReactElement {
  return (
    <kbd
      className={cn("inline-flex items-center gap-1", className)}
      data-slot="kbd-group"
      {...props}
    />
  );
}
