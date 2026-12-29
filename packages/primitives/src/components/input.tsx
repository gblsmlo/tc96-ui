'use client'

import { Input as InputPrimitive } from '@base-ui/react/input'
import type * as React from 'react'
import { cn } from '@tc96/utils'

export type InputProps = Omit<
  InputPrimitive.Props & React.RefAttributes<HTMLInputElement>,
  'size'
> & {
  /** Height step: `sm`, `default` or `lg`; a number is the native `size` attribute and keeps the default height. */
  size?: 'sm' | 'default' | 'lg' | number
  /** `ghost` draws the border and the background only on hover, focus or error, for a value edited in place, such as a table cell. */
  variant?: 'default' | 'ghost'
  /** Side the text sits on; `end` lines numbers up in a column. */
  align?: 'start' | 'end'
  /** Drops the border, background and focus ring of the wrapper, for an input that sits inside another bordered control. The wrapper keeps its full width. */
  unstyled?: boolean
  /** Renders a plain `input` instead of the Base UI `Input`. Needed when this component is the `render` target of a Base UI part, which supplies its own input behavior. */
  nativeInput?: boolean
}

/**
 * A text input in a bordered wrapper. `className` styles the wrapper; every other prop goes to the `input`.
 * The wrapper shows the focus ring and the invalid and disabled states through `:has()`.
 */
export function Input({
  align = 'start',
  className,
  size = 'default',
  unstyled = false,
  nativeInput = false,
  style,
  variant = 'default',
  ...props
}: InputProps): React.ReactElement {
  const inputClassName = cn(
    'h-8.5 w-full min-w-0 rounded-[inherit] px-[calc(--spacing(3)-1px)] text-foreground leading-8.5 outline-none [transition:background-color_5000000s_ease-in-out_0s] placeholder:text-muted-foreground/72 sm:h-7.5 sm:leading-7.5 autofill:[-webkit-text-fill-color:var(--foreground)]',
    align === 'end' && 'text-end',
    size === 'sm' &&
      'h-7.5 px-[calc(--spacing(2.5)-1px)] leading-7.5 sm:h-6.5 sm:leading-6.5',
    size === 'lg' && 'h-9.5 leading-9.5 sm:h-8.5 sm:leading-8.5',
    props.type === 'search' &&
      '[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none',
    props.type === 'file' &&
      'text-muted-foreground file:me-3 file:bg-transparent file:font-medium file:text-foreground file:text-sm',
  )

  return (
    <span
      className={
        cn(
          unstyled && 'w-full',
          !unstyled &&
            'relative inline-flex w-full rounded-lg border not-dark:bg-clip-padding text-base ring-ring/24 transition-shadow has-focus-visible:has-aria-invalid:border-destructive/64 has-focus-visible:has-aria-invalid:ring-destructive/16 has-aria-invalid:border-destructive/36 has-focus-visible:border-ring has-autofill:bg-foreground/4 has-disabled:opacity-64 has-focus-visible:ring-[3px] sm:text-sm dark:has-autofill:bg-foreground/8 dark:has-aria-invalid:ring-destructive/24',
          !unstyled &&
            variant === 'default' &&
            'border-input bg-background shadow-(shadow:--input-shadow) before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-[0_1px_--theme(--color-black/4%)] has-[:disabled,:focus-visible,[aria-invalid]]:shadow-none dark:bg-input/32 dark:not-has-disabled:not-has-focus-visible:not-has-aria-invalid:before:shadow-[0_-1px_--theme(--color-white/6%)]',
          !unstyled &&
            variant === 'ghost' &&
            'border-transparent hover:bg-accent',
          className,
        ) || undefined
      }
      data-size={size}
      data-slot="input-control"
    >
      {nativeInput ? (
        <input
          className={inputClassName}
          data-slot="input"
          size={typeof size === 'number' ? size : undefined}
          style={typeof style === 'function' ? undefined : style}
          {...props}
        />
      ) : (
        <InputPrimitive
          className={inputClassName}
          data-slot="input"
          size={typeof size === 'number' ? size : undefined}
          style={style}
          {...props}
        />
      )}
    </span>
  )
}

export { InputPrimitive }
