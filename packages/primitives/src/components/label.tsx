'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type React from 'react'
import { cn } from '@tc96/utils'

/**
 * A standalone `label`, `inline-flex` with a `gap-2`, for a control that has no `Field` around it, such as a `Checkbox` or `Radio` row.
 * Use `FieldLabel` inside a `Field` instead. Pass `render` to change the element.
 * It adds no mark for a required control: put `required` on the control, which announces it, and write the mark in the children when the form needs one.
 */
export function Label({
  className,
  render,
  ...props
}: useRender.ComponentProps<'label'>): React.ReactElement {
  const defaultProps = {
    className: cn(
      'inline-flex items-center gap-2 font-medium text-base/4.5 text-foreground sm:text-sm/4',
      className,
    ),
    'data-slot': 'label',
  }

  return useRender({
    defaultTagName: 'label',
    props: mergeProps<'label'>(defaultProps, props),
    render,
  })
}
