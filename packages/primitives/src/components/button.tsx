'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'
import { cn } from '@tc96/utils'
import { ignoreClick } from '../internal/ignore-click'
import { InputGroupDisabledContext } from '../internal/input-group-context'
import { Spinner } from '@tc96/primitives/spinner'

export const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-medium text-base outline-none transition-shadow before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-lg)-1px)] pointer-coarse:after:absolute pointer-coarse:after:size-full pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-64 data-disabled:pointer-events-none data-disabled:opacity-64 data-loading:select-none data-loading:text-transparent sm:text-sm [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0",
  {
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
    variants: {
      size: {
        default: 'h-9 px-[calc(--spacing(3)-1px)] sm:h-8',
        icon: 'size-9 sm:size-8',
        'icon-lg': 'size-10 sm:size-9',
        'icon-sm': 'size-8 sm:size-7',
        'icon-xl':
          "size-11 sm:size-10 [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
        lg: 'h-10 px-[calc(--spacing(3.5)-1px)] sm:h-9',
        sm: 'h-8 gap-1.5 px-[calc(--spacing(2.5)-1px)] sm:h-7',
        xl: "h-11 px-[calc(--spacing(4)-1px)] text-lg sm:h-10 sm:text-base [&_svg:not([class*='size-'])]:size-5 sm:[&_svg:not([class*='size-'])]:size-4.5",
      },
      variant: {
        default:
          'not-disabled:not-data-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)] border-primary bg-primary text-primary-foreground shadow-primary/24 shadow-xs hover:bg-primary/90 data-pressed:bg-primary/90 *:data-[slot=button-loading-indicator]:text-primary-foreground [:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)] [:disabled,[data-disabled],:active,[data-pressed]]:shadow-none',
        destructive:
          'not-disabled:not-data-disabled:inset-shadow-[0_1px_--theme(--color-white/16%)] border-destructive bg-destructive text-white shadow-destructive/24 shadow-xs hover:bg-destructive/90 data-pressed:bg-destructive/90 *:data-[slot=button-loading-indicator]:text-white [:active,[data-pressed]]:inset-shadow-[0_1px_--theme(--color-black/8%)] [:disabled,[data-disabled],:active,[data-pressed]]:shadow-none',
        'destructive-outline':
          'border-input bg-popover bg-[image:linear-gradient(var(--button-tint),var(--button-tint))] not-dark:bg-clip-padding text-destructive-foreground shadow-(shadow:--input-shadow) not-disabled:not-data-disabled:not-active:not-data-pressed:before:shadow-[0_1px_--theme(--color-black/4%)] hover:border-destructive/32 hover:[--button-tint:--alpha(var(--destructive)/4%)] data-pressed:border-destructive/32 data-pressed:[--button-tint:--alpha(var(--destructive)/4%)] *:data-[slot=button-loading-indicator]:text-foreground dark:[--button-tint:--alpha(var(--input)/32%)] dark:not-disabled:not-data-disabled:before:shadow-[0_-1px_--theme(--color-white/2%)] dark:not-disabled:not-data-disabled:not-active:not-data-pressed:before:shadow-[0_-1px_--theme(--color-white/6%)] [:disabled,[data-disabled],:active,[data-pressed]]:shadow-none',
        ghost:
          'border-transparent text-foreground hover:bg-accent data-pressed:bg-accent *:data-[slot=button-loading-indicator]:text-foreground',
        link: 'border-transparent px-0 text-foreground underline-offset-4 hover:underline data-pressed:underline *:data-[slot=button-loading-indicator]:text-foreground',
        outline:
          'border-input bg-popover bg-[image:linear-gradient(var(--button-tint),var(--button-tint))] not-dark:bg-clip-padding text-foreground shadow-(shadow:--input-shadow) not-disabled:not-data-disabled:not-active:not-data-pressed:before:shadow-[0_1px_--theme(--color-black/4%)] hover:[--button-tint:--alpha(var(--accent)/50%)] data-pressed:[--button-tint:--alpha(var(--accent)/50%)] *:data-[slot=button-loading-indicator]:text-foreground dark:[--button-tint:--alpha(var(--input)/32%)] dark:data-pressed:[--button-tint:--alpha(var(--input)/64%)] dark:hover:[--button-tint:--alpha(var(--input)/64%)] dark:not-disabled:not-data-disabled:before:shadow-[0_-1px_--theme(--color-white/2%)] dark:not-disabled:not-data-disabled:not-active:not-data-pressed:before:shadow-[0_-1px_--theme(--color-white/6%)] [:disabled,[data-disabled],:active,[data-pressed]]:shadow-none',
        secondary:
          'border-transparent bg-background bg-[image:linear-gradient(var(--button-tint),var(--button-tint))] [--button-tint:var(--secondary)] text-secondary-foreground hover:[--button-tint:--alpha(var(--secondary)/90%)] data-pressed:[--button-tint:--alpha(var(--secondary)/90%)] *:data-[slot=button-loading-indicator]:text-secondary-foreground [:active,[data-pressed]]:[--button-tint:--alpha(var(--secondary)/80%)]',
      },
    },
  },
)

export interface ButtonProps extends useRender.ComponentProps<'button'> {
  /** Visual weight: `default` is the filled primary action, `destructive` a filled irreversible one, `outline`, `secondary` and `ghost` lower the emphasis, and `link` looks like text. */
  variant?: VariantProps<typeof buttonVariants>['variant']
  /** Height and padding; the `icon*` sizes are square for a button that holds only an icon. */
  size?: VariantProps<typeof buttonVariants>['size']
  /** Shows a spinner over the label, which turns transparent so the width does not change. The button keeps its focus and its place in the tab order, but ignores clicks and does not submit its form. */
  loading?: boolean
}

/**
 * A button for an action. Renders a `button` with `type="button"` unless `render` swaps the element, such as a link, and then no `type` is set.
 * Inside a disabled `InputGroup` it is disabled too.
 */
export function Button({
  className,
  variant,
  size,
  render,
  children,
  loading = false,
  disabled,
  onKeyDown,
  ...props
}: ButtonProps): React.ReactElement {
  const groupDisabled = React.useContext(InputGroupDisabledContext)
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>['type'] =
    render ? undefined : 'button'

  const defaultProps = {
    children: (
      <>
        {children}
        {loading && (
          <Spinner
            className="pointer-events-none absolute"
            data-slot="button-loading-indicator"
          />
        )}
      </>
    ),
    className: cn(buttonVariants({ className, size, variant })),
    'aria-disabled': loading || undefined,
    'data-disabled': loading ? '' : undefined,
    'data-loading': loading ? '' : undefined,
    'data-slot': 'button',
    disabled: groupDisabled || disabled,
    onClickCapture: loading ? ignoreClick : undefined,
    onKeyDown: loading ? undefined : onKeyDown,
    type: typeValue,
  }

  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(defaultProps, props),
    render,
  })
}
