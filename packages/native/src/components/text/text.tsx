import type { TextContractProps } from '@tc96/core/contracts/text'
import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import * as React from 'react'
import {
  Text as NativeText,
  type TextProps as NativeTextProps,
} from 'react-native'
import { TextClassContext } from '../../internal/text-class-context'

type VariantClasses = {
  [Name in Exclude<keyof TextContractProps, 'truncate'>]-?: Record<
    NonNullable<TextContractProps[Name]>,
    string
  >
}

export const textVariants = cva('', {
  defaultVariants: {
    family: 'sans',
    foreground: 'base',
    size: 'base',
    weight: 'normal',
  },
  variants: {
    // React Native swaps left and right in a right-to-left layout, so they already mean start and end.
    align: {
      center: 'text-center',
      end: 'text-right',
      justify: 'text-justify',
      left: 'text-left',
      right: 'text-right',
      start: 'text-left',
    },
    family: {
      heading: '',
      mono: 'ios:font-[Menlo] android:font-[monospace]',
      sans: '',
    },
    foreground: {
      base: 'text-foreground',
      destructive: 'text-destructive-foreground',
      inherit: '',
      muted: 'text-muted-foreground',
    },
    size: {
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
      '4xl': 'text-4xl',
      '5xl': 'text-5xl',
      '6xl': 'text-6xl',
      '7xl': 'text-7xl',
      '8xl': 'text-8xl',
      base: 'text-base',
      lg: 'text-lg',
      sm: 'text-sm',
      xl: 'text-xl',
      xs: 'text-xs',
    },
    // tailwind-merge drops a line height that comes before a font size, so this stays after `size`.
    leading: {
      loose: 'leading-loose',
      none: 'leading-none',
      normal: 'leading-normal',
      relaxed: 'leading-relaxed',
      snug: 'leading-snug',
      tight: 'leading-tight',
    },
    tracking: {
      normal: 'tracking-normal',
      tight: 'tracking-tight',
      tighter: 'tracking-tighter',
      wide: 'tracking-wide',
      wider: 'tracking-wider',
      widest: 'tracking-widest',
    },
    weight: {
      black: 'font-black',
      bold: 'font-bold',
      extrabold: 'font-extrabold',
      extralight: 'font-extralight',
      light: 'font-light',
      medium: 'font-medium',
      normal: 'font-normal',
      semibold: 'font-semibold',
      thin: 'font-thin',
    },
  } satisfies VariantClasses,
})

export interface TextProps extends TextContractProps, NativeTextProps {
  className?: string
}

/**
 * Text on the theme's type scale. A bare `Text` is body text in the theme foreground.
 * `foreground="inherit"` takes the color of the control around it, such as a `Button`.
 * Pass `role="heading"` on a title: the size carries no meaning for a screen reader.
 */
export function Text({
  align,
  className,
  family,
  foreground,
  leading,
  numberOfLines,
  size,
  tracking,
  truncate,
  weight,
  ...props
}: TextProps): React.ReactElement {
  const surfaceClass = React.useContext(TextClassContext)

  return (
    <NativeText
      className={cn(
        textVariants({
          align,
          family,
          foreground,
          leading,
          size,
          tracking,
          weight,
        }),
        foreground === 'inherit' && surfaceClass,
        className,
      )}
      numberOfLines={truncate ? 1 : numberOfLines}
      {...props}
    />
  )
}
