"use client";

import { Field as FieldPrimitive } from "@base-ui/react/field";
import type React from "react";
import { cn } from "@tc96/utils";

/**
 * Groups a control with its label, description and error, and wires them together: the label names the control, the description and the error describe it.
 * A flex column with a `gap-2`. It owns the disabled, invalid, touched and dirty state the parts read through `data-*` attributes.
 * Inside a `Form`, the error appears after submit and clears when the value changes.
 */
export function Field({
  className,
  ...props
}: FieldPrimitive.Root.Props): React.ReactElement {
  return (
    <FieldPrimitive.Root
      className={cn("flex flex-col items-start gap-2", className)}
      data-slot="field"
      {...props}
    />
  );
}

/**
 * The visible name of the control, linked to it by `for` and `id`, in `font-medium`.
 * Wrap a `Checkbox` or `Radio` in it to make the whole row the click target.
 */
export function FieldLabel({
  className,
  ...props
}: FieldPrimitive.Label.Props): React.ReactElement {
  return (
    <FieldPrimitive.Label
      className={cn(
        "inline-flex items-center gap-2 font-medium text-base/4.5 text-foreground data-disabled:opacity-64 sm:text-sm/4",
        className,
      )}
      data-slot="field-label"
      {...props}
    />
  );
}

/**
 * One control and its label inside a `Field` that holds a group, such as a radio group.
 * Lets each item be disabled on its own and keeps its label bound to its own control.
 */
export function FieldItem({
  className,
  ...props
}: FieldPrimitive.Item.Props): React.ReactElement {
  return (
    <FieldPrimitive.Item
      className={cn("flex", className)}
      data-slot="field-item"
      {...props}
    />
  );
}

/**
 * Help text under the control, in `text-xs` muted. The control is described by it through `aria-describedby`.
 */
export function FieldDescription({
  className,
  ...props
}: FieldPrimitive.Description.Props): React.ReactElement {
  return (
    <FieldPrimitive.Description
      className={cn("text-muted-foreground text-xs", className)}
      data-slot="field-description"
      {...props}
    />
  );
}

/**
 * The validation message, in `text-xs` destructive. Renders only while the field is invalid.
 * Pass `match` to tie it to one validity key (`valueMissing`, `typeMismatch`) or `true` to show it for an invalid state set from outside.
 */
export function FieldError({
  className,
  ...props
}: FieldPrimitive.Error.Props): React.ReactElement {
  return (
    <FieldPrimitive.Error
      className={cn("text-destructive-foreground text-xs", className)}
      data-slot="field-error"
      {...props}
    />
  );
}

/** The Base UI field control: a bare `input` wired to the surrounding `Field`, for a native type such as a range that `Input` does not style. */
export const FieldControl: typeof FieldPrimitive.Control =
  FieldPrimitive.Control;
/** Render prop that receives the field's validity state, to show feedback of your own. */
export const FieldValidity: typeof FieldPrimitive.Validity =
  FieldPrimitive.Validity;

export { FieldPrimitive };
