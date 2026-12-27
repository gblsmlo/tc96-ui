import type {
  ButtonContractProps,
  ButtonSize,
  ButtonVariant,
} from '@tc96/core/contracts/button'
import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import * as React from 'react'
import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  View,
} from 'react-native'
import { TextClassContext } from '../../internal/text-class-context'
import { touchInset } from '../../internal/touch-inset'
import { Text } from '../text/text'

export const buttonVariants = cva(
  'shrink-0 flex-row items-center justify-center self-start rounded-lg border',
  {
    defaultVariants: { size: 'default', variant: 'default' },
    variants: {
      size: {
        default: 'h-9 px-3',
        icon: 'size-9',
        'icon-lg': 'size-10',
        'icon-sm': 'size-8',
        'icon-xl': 'size-11',
        lg: 'h-10 px-3.5',
        sm: 'h-8 px-2.5',
        xl: 'h-11 px-4',
      } satisfies Record<ButtonSize, string>,
      variant: {
        default: 'border-primary bg-primary active:bg-primary/90',
        destructive:
          'border-destructive bg-destructive active:bg-destructive/90',
        'destructive-outline':
          'border-input bg-popover active:border-destructive/32 active:bg-destructive/4',
        ghost: 'border-transparent active:bg-accent',
        link: 'border-transparent px-0',
        outline: 'border-input bg-popover active:bg-accent',
        secondary: 'border-transparent bg-secondary active:bg-secondary/80',
      } satisfies Record<ButtonVariant, string>,
    },
  },
)

const labelClasses: Record<ButtonVariant, string> = {
  default: 'text-primary-foreground',
  destructive: 'text-white',
  'destructive-outline': 'text-destructive-foreground',
  ghost: 'text-foreground',
  link: 'text-foreground underline',
  outline: 'text-foreground',
  secondary: 'text-secondary-foreground',
}

const spinnerClasses: Record<ButtonVariant, string> = {
  default: 'accent-primary-foreground',
  destructive: 'accent-white',
  'destructive-outline': 'accent-foreground',
  ghost: 'accent-foreground',
  link: 'accent-foreground',
  outline: 'accent-foreground',
  secondary: 'accent-secondary-foreground',
}

const heights: Record<ButtonSize, number> = {
  default: 36,
  icon: 36,
  'icon-lg': 40,
  'icon-sm': 32,
  'icon-xl': 44,
  lg: 40,
  sm: 32,
  xl: 44,
}

export interface ButtonProps
  extends ButtonContractProps, Omit<PressableProps, 'children' | 'disabled'> {
  /** A string becomes the label. Beside an icon, use `Text` with `foreground="inherit"`. */
  children?: React.ReactNode
  className?: string
}

/**
 * A button for an action. The area that answers a touch is at least 44 points high at every size, up to the edges of the parent view.
 * With `loading`, a spinner covers the content, the width does not change and presses are ignored.
 * A button that holds only an icon needs `aria-label`.
 */
export function Button({
  children,
  className,
  disabled = false,
  loading = false,
  size = 'default',
  variant = 'default',
  ...props
}: ButtonProps): React.ReactElement {
  return (
    <TextClassContext.Provider value={labelClasses[variant]}>
      <Pressable
        accessibilityState={{ busy: loading, disabled: disabled || loading }}
        className={cn(
          buttonVariants({ size, variant }),
          disabled && 'opacity-64',
          className,
        )}
        hitSlop={touchInset(heights[size])}
        role="button"
        {...props}
        disabled={disabled || loading}
      >
        <View
          className={cn(
            'flex-row items-center justify-center gap-2',
            loading && 'opacity-0',
          )}
        >
          {React.Children.map(children, (child) =>
            typeof child === 'string' || typeof child === 'number' ? (
              <Text
                foreground="inherit"
                numberOfLines={1}
                size={size === 'xl' ? 'lg' : 'base'}
                weight="medium"
              >
                {child}
              </Text>
            ) : (
              child
            ),
          )}
        </View>
        {loading && (
          <ActivityIndicator
            className="absolute"
            colorClassName={spinnerClasses[variant]}
            size="small"
          />
        )}
      </Pressable>
    </TextClassContext.Provider>
  )
}
