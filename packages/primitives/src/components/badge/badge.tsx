'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import { cn } from '@tc96/utils'

/** The class string of a variant and a size, for an element that cannot be passed to `render`. */
export const badgeVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-sm border border-transparent font-medium outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-64 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-3 [&_svg]:pointer-events-none [&_svg]:shrink-0 [button&,a&]:cursor-pointer [button&,a&]:pointer-coarse:after:absolute [button&,a&]:pointer-coarse:after:size-full [button&,a&]:pointer-coarse:after:min-h-11 [button&,a&]:pointer-coarse:after:min-w-11",
  {
    defaultVariants: {
      size: 'default',
      variant: 'primary',
    },
    variants: {
      size: {
        default: 'h-5 min-w-5 px-1 text-xs',
        large:
          "h-6 min-w-6 px-1.5 text-sm [&_svg:not([class*='size-'])]:size-3.5",
      },
      variant: {
        primary:
          'bg-primary text-primary-foreground [button&,a&]:hover:bg-primary/90',
        destructive:
          'bg-destructive text-white [button&,a&]:hover:bg-destructive/90',
        error:
          'bg-destructive/8 text-destructive-foreground dark:bg-destructive/16',
        info: 'bg-info/8 text-info-foreground dark:bg-info/16',
        outline:
          'border-input bg-background text-foreground dark:bg-input/32 [button&,a&]:hover:bg-accent/50 dark:[button&,a&]:hover:bg-input/48',
        secondary:
          'bg-secondary text-secondary-foreground [button&,a&]:hover:bg-secondary/90',
        success: 'bg-success/8 text-success-foreground dark:bg-success/16',
        warning:
          'bg-warning/8 text-[color-mix(in_srgb,var(--warning-foreground),var(--color-black)_12%)] dark:bg-warning/16 dark:text-warning-foreground',
      },
    },
  },
)

export interface BadgeProps extends useRender.ComponentProps<'span'> {
  /**
   * Background, text and border color. `primary`, `secondary` and `destructive` are filled, `outline` has an `--input` border,
   * and `error`, `info`, `success` and `warning` tint the background and color the text with the status.
   */
  variant?: VariantProps<typeof badgeVariants>['variant']
  /** Height, text and icon: 20px with 12px text and icon, or 24px with 14px text and icon at `large`. */
  size?: VariantProps<typeof badgeVariants>['size']
}

/**
 * A short label next to the thing it describes: a status, a stage, a count, a plan.
 * Renders a `span` with no role, or the element passed in `render`; as an `a` or a `button` it gets a pointer cursor,
 * a focus ring and a 44px hit area on coarse pointers. An icon before the text is decorative: pass `aria-hidden="true"`.
 * It has no shape prop: a count is round with `className="rounded-full"`.
 */

export function Badge({
  className,
  variant,
  size,
  render,
  ...props
}: BadgeProps): React.ReactElement {
  const defaultProps = {
    className: cn(badgeVariants({ className, size, variant })),
    'data-slot': 'badge',
  }

  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(defaultProps, props),
    render,
  })
}
