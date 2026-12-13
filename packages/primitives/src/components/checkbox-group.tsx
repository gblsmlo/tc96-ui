"use client";

import { CheckboxGroup as CheckboxGroupPrimitive } from "@base-ui/react/checkbox-group";
import type React from "react";
import { cn } from "@tc96/utils";

/**
 * A vertical stack of `Checkbox` items that share one array value, exposed as a `group`.
 * Name it with `aria-labelledby` or a `FieldLabel`. Give it `allValues` and a `Checkbox` with `parent` to get a select-all checkbox.
 */
export function CheckboxGroup({
  className,
  ...props
}: CheckboxGroupPrimitive.Props): React.ReactElement {
  return (
    <CheckboxGroupPrimitive
      className={cn("flex flex-col items-start gap-3", className)}
      {...props}
    />
  );
}

export { CheckboxGroupPrimitive };
