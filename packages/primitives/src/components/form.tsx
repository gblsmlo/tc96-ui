"use client";

import { Form as FormPrimitive } from "@base-ui/react/form";
import type React from "react";
import { cn } from "@tc96/utils";

/**
 * A native `form` that connects to the `Field` parts inside it.
 * It turns off the browser's validation bubble, shows each `FieldError` after the first submit, blocks the submit while a field is invalid and focuses the first invalid control. Fields are stacked in a column with a `gap-4`.
 */
export function Form({
  className,
  ...props
}: FormPrimitive.Props): React.ReactElement {
  return (
    <FormPrimitive
      className={cn("flex flex-col gap-4", className)}
      data-slot="form"
      {...props}
    />
  );
}

export { FormPrimitive };
