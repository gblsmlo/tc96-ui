import type {
  EmptyMediaContractProps,
  EmptyMediaVariant,
} from '@tc96/core/contracts/empty'
import { cn } from '@tc96/utils'
import { cva } from 'class-variance-authority'
import type * as React from 'react'
import { View, type ViewProps } from 'react-native'
import { Text, type TextProps } from '../text/text'

export interface EmptyProps extends ViewProps {
  className?: string
}

/**
 * The empty state of a region: a centered column with a header and optional content. Fills its container.
 * As the `ListEmptyComponent` of a list, it needs `flexGrow: 1` in the `contentContainerStyle` to center in the free height.
 */
export function Empty({ className, ...props }: EmptyProps): React.ReactElement {
  return (
    <View
      className={cn(
        'flex-1 items-center justify-center gap-6 px-6 py-12',
        className,
      )}
      {...props}
    />
  )
}

/** Groups the media, the title and the description in a centered column. */
export function EmptyHeader({
  className,
  ...props
}: EmptyProps): React.ReactElement {
  return <View className={cn('max-w-sm items-center', className)} {...props} />
}

export const emptyMediaVariants = cva('items-center justify-center', {
  defaultVariants: { variant: 'default' },
  variants: {
    variant: {
      default: 'bg-transparent',
      icon: 'size-9 rounded-md border border-border bg-card',
    } satisfies Record<EmptyMediaVariant, string>,
  },
})

export interface EmptyMediaProps extends EmptyMediaContractProps, EmptyProps {}

/** The picture above the title. `icon` frames an icon in a 36 point tile with two tilted tiles behind it. */
export function EmptyMedia({
  children,
  className,
  variant = 'default',
  ...props
}: EmptyMediaProps): React.ReactElement {
  const tile = emptyMediaVariants({ variant })

  return (
    <View className={cn('mb-6', className)} {...props}>
      {variant === 'icon' && (
        <>
          <View
            aria-hidden
            className={cn(tile, 'absolute right-1.5 bottom-0 -rotate-10')}
          />
          <View
            aria-hidden
            className={cn(tile, 'absolute bottom-0 left-1.5 rotate-10')}
          />
        </>
      )}
      <View className={tile}>{children}</View>
    </View>
  )
}

/** The title of an `Empty`. Pass `role="heading"` when it titles the screen. */
export function EmptyTitle(props: TextProps): React.ReactElement {
  return (
    <Text align="center" family="heading" size="xl" weight="bold" {...props} />
  )
}

/** The muted supporting text under an `EmptyTitle`. */
export function EmptyDescription({
  className,
  ...props
}: TextProps): React.ReactElement {
  return (
    <Text
      align="center"
      className={cn('mt-1', className)}
      foreground="muted"
      size="sm"
      {...props}
    />
  )
}

/** The actions under the header, such as buttons or an input. */
export function EmptyContent({
  className,
  ...props
}: EmptyProps): React.ReactElement {
  return (
    <View
      className={cn('w-full max-w-sm items-center gap-4', className)}
      {...props}
    />
  )
}
