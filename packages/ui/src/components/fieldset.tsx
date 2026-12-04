"use client";

import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import type React from "react";
import { cn } from "@tc96/utils";

/**
 * Groups related fields under one `FieldsetLegend`, stacked in a column with a `gap-6`.
 * Renders a native `fieldset`, so `disabled` turns off every control inside it, nested fieldsets included. The parts inside read the state through `data-disabled`.
 */
export function Fieldset({
  className,
  ...props
}: FieldsetPrimitive.Root.Props): React.ReactElement {
  return (
    <FieldsetPrimitive.Root
      className={cn("flex flex-col gap-6", className)}
      data-slot="fieldset"
      {...props}
    />
  );
}
/**
 * The title of the group, in `font-semibold`. It names the `fieldset` (or a `RadioGroup` inside it) through `aria-labelledby`.
 */
export function FieldsetLegend({
  className,
  ...props
}: FieldsetPrimitive.Legend.Props): React.ReactElement {
  return (
    <FieldsetPrimitive.Legend
      className={cn("font-semibold text-foreground", className)}
      data-slot="fieldset-legend"
      {...props}
    />
  );
}

export { FieldsetPrimitive };
