import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@tc96/utils";

const alertVariants = cva(
  "relative grid w-full items-start gap-x-2 gap-y-0.5 rounded-xl border px-3.5 py-3 text-card-foreground text-sm has-[>svg]:has-data-[slot=alert-action]:grid-cols-[calc(var(--spacing)*4)_1fr_auto] has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:gap-x-2 [&>svg]:h-lh [&>svg]:w-4",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default:
          "bg-transparent dark:bg-input/32 [&>svg]:text-muted-foreground",
        error: "bg-destructive/4 [&>svg]:text-destructive",
        info: "bg-info/4 [&>svg]:text-info",
        success: "bg-success/4 [&>svg]:text-success",
        warning: "bg-warning/4 [&>svg]:text-warning",
      },
    },
  },
);

export interface AlertProps extends React.ComponentProps<"div"> {
  /** Background tint and icon color. Every variant keeps the same 1px border. */
  variant?: VariantProps<typeof alertVariants>["variant"];
  /**
   * Live role, `"alert"` by default, so a screen reader announces the alert when it is inserted.
   * Pass `"status"` for a message that is on screen from the first render.
   */
  role?: React.AriaRole;
}

/**
 * A callout in the flow of the page for something the user should know or act on now.
 * A grid: an `svg` as a direct child takes a 16px first column, and an `AlertAction` adds a column at the end.
 * Label a status icon with `role="img"` and `aria-label`, or hide it with `aria-hidden="true"` when the title already says it.
 */
export function Alert({
  className,
  variant,
  ...props
}: AlertProps): React.ReactElement {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      role="alert"
      {...props}
    />
  );
}

/** The title, in `font-medium`. After an icon it moves to the text column. */
export function AlertTitle({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn("font-medium [svg~&]:col-start-2", className)}
      data-slot="alert-title"
      {...props}
    />
  );
}

/** The body text, in `text-muted-foreground`; stacks its children 10px apart. After an icon it moves to the text column. */
export function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 text-muted-foreground [svg~&]:col-start-2",
        className,
      )}
      data-slot="alert-description"
      {...props}
    />
  );
}

/** The buttons. From `sm` up it sits in the last column, centered across the text; below `sm` it drops under the text. */
export function AlertAction({
  className,
  ...props
}: React.ComponentProps<"div">): React.ReactElement {
  return (
    <div
      className={cn(
        "flex gap-1 max-sm:col-start-2 max-sm:mt-2 sm:row-start-1 sm:row-end-3 sm:self-center sm:[[data-slot=alert-description]~&]:col-start-2 sm:[[data-slot=alert-title]~&]:col-start-2 sm:[svg~&]:col-start-2 sm:[svg~[data-slot=alert-description]~&]:col-start-3 sm:[svg~[data-slot=alert-title]~&]:col-start-3",
        className,
      )}
      data-slot="alert-action"
      {...props}
    />
  );
}
