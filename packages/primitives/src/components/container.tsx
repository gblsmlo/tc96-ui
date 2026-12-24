'use client'

import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cn } from '@tc96/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import type * as React from 'react'

export const containerVariants = cva('mx-auto w-full', {
  defaultVariants: {
    padded: true,
    size: 'lg',
  },
  variants: {
    padded: {
      false: '',
      true: 'px-4 sm:px-6',
    },
    size: {
      '2xl': 'max-w-screen-2xl',
      full: 'max-w-full',
      lg: 'max-w-screen-lg',
      md: 'max-w-screen-md',
      sm: 'max-w-screen-sm',
      xl: 'max-w-screen-xl',
    },
  },
})

type ContainerVariantProps = VariantProps<typeof containerVariants>

export interface ContainerProps extends useRender.ComponentProps<'div'> {
  /** Adds horizontal padding (`px-4`, `px-6` from `sm`). Defaults to `true`. */
  padded?: ContainerVariantProps['padded']
  /** Maximum width: `sm`, `md`, `lg`, `xl` and `2xl` map to the Tailwind `screen` widths, `full` removes the limit. Defaults to `lg`. */
  size?: ContainerVariantProps['size']
}

/** A horizontally centered block with a maximum width, for the content of a page. Renders a `div`; `render` swaps the element. */
export function Container({
  className,
  padded,
  render,
  size,
  ...props
}: ContainerProps): React.ReactElement {
  const defaultProps = {
    className: cn(containerVariants({ padded, size }), className),
    'data-slot': 'container',
  }

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(defaultProps, props),
    render,
  })
}
