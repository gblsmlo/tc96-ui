import type * as React from "react";
import { cn } from "@tc96/utils";

/**
 * A muted container that groups one or more `FramePanel`s, with a `FrameHeader` and `FrameFooter` outside the panels, as a `div` with `p-1`.
 * Adjacent panels are separated by a 4px gap. It has no role: wrap it in a `section` named with `aria-labelledby` when it must be a landmark.
 */
export function Frame({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl bg-muted/72 p-1",
        "*:[[data-slot=frame-panel]+[data-slot=frame-panel]]:mt-1",
        className,
      )}
      data-slot="frame"
      {...props}
    />
  );
}

/** A raised, bordered surface holding the main content of a `Frame`, with `p-5` padding. Override the padding with `className`, for example `p-0` around a list. */
export function FramePanel({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn(
        "relative rounded-xl border bg-background bg-clip-padding p-5 shadow-(shadow:--card-shadow) before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-xl)-1px)] before:shadow-[0_1px_--theme(--color-black/4%)] dark:before:shadow-[0_-1px_--theme(--color-white/6%)]",
        className,
      )}
      data-slot="frame-panel"
      {...props}
    />
  );
}

/** The `header` element above the panels, holding a `FrameTitle` and a `FrameDescription`. It is a `banner` landmark only outside a sectioning element. */
export function FrameHeader({
  className,
  ...props
}: React.ComponentProps<"header">): React.ReactElement {
  return (
    <header
      className={cn("flex flex-col px-5 py-4", className)}
      data-slot="frame-panel-header"
      {...props}
    />
  );
}

/** The title of the frame, in `font-semibold`. It is a `div`, not a heading: render a heading inside it when the page outline needs one. */
export function FrameTitle({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("font-semibold text-sm", className)}
      data-slot="frame-panel-title"
      {...props}
    />
  );
}

/** A muted sentence under the `FrameTitle` about what the panels hold. */
export function FrameDescription({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("text-muted-foreground text-sm", className)}
      data-slot="frame-panel-description"
      {...props}
    />
  );
}

/** The `footer` element below the panels, for a note or the actions that apply to them. It is a `contentinfo` landmark only outside a sectioning element. */
export function FrameFooter({
  className,
  ...props
}: React.ComponentProps<"footer">): React.ReactElement {
  return (
    <footer
      className={cn("px-5 py-4", className)}
      data-slot="frame-panel-footer"
      {...props}
    />
  );
}
