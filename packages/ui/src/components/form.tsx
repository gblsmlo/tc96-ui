"use client";

import { Form as FormPrimitive } from "@base-ui/react/form";
import type React from "react";

/**
 * A native `form` that connects to the `Field` parts inside it.
 * It turns off the browser's validation bubble, shows each `FieldError` after the first submit, blocks the submit while a field is invalid and focuses the first invalid control. Without a `className` it adds no layout.
 */
export function Form({
  className,
  ...props
}: FormPrimitive.Props): React.ReactElement {
  return <FormPrimitive className={className} data-slot="form" {...props} />;
}

export { FormPrimitive };
