'use client'

import { Switch as SwitchPrimitive } from '@base-ui/react/switch'
import type React from 'react'
import { cn } from '@tc96/utils'

/**
 * An on/off toggle with a sliding thumb, exposed as a `switch`.
 * Mark it invalid with `aria-invalid`; inside a `Field` the invalid state comes from the field.
 * It has one size; for a smaller one set `--thumb-size` in `className`, such as `[--thumb-size:--spacing(4)] sm:[--thumb-size:--spacing(3)]`.
 * Name it with a wrapping or `htmlFor` `Label`, or with `aria-label` when no text is visible.
 */
export function Switch({
  className,
  ...props
}: SwitchPrimitive.Root.Props): React.ReactElement {
  return (
    <SwitchPrimitive.Root
      className={cn(
        'inline-flex h-[calc(var(--thumb-size)+2px)] w-[calc(var(--thumb-size)*2-2px)] shrink-0 items-center rounded-full p-px outline-none transition-[background-color,box-shadow] duration-normal [--thumb-size:--spacing(5)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background aria-invalid:ring-1 aria-invalid:ring-destructive aria-invalid:ring-offset-1 aria-invalid:ring-offset-background focus-visible:aria-invalid:ring-2 data-disabled:cursor-not-allowed data-checked:bg-primary data-unchecked:bg-input data-disabled:opacity-64 sm:[--thumb-size:--spacing(4)]',
        className,
      )}
      data-slot="switch"
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'pointer-events-none block aspect-square h-full origin-left in-[[role=switch]:active,[data-slot=label]:active,[data-slot=field-label]:active]:not-data-disabled:scale-x-110 in-[[role=switch]:active,[data-slot=label]:active,[data-slot=field-label]:active]:rounded-[var(--thumb-size)/calc(var(--thumb-size)*1.1)] rounded-(--thumb-size) bg-background shadow-(shadow:--input-shadow) will-change-transform [transition:translate_.15s,border-radius_.15s,scale_.1s_.1s,transform-origin_.15s] data-checked:origin-[var(--thumb-size)_50%] data-checked:translate-x-[calc(var(--thumb-size)-4px)] rtl:origin-right rtl:data-checked:origin-left rtl:data-checked:-translate-x-[calc(var(--thumb-size)-4px)]',
        )}
        data-slot="switch-thumb"
      />
    </SwitchPrimitive.Root>
  )
}

export { SwitchPrimitive }
