import type {
  ListContractProps,
  ListContractVariant,
} from '@tc96/core/contracts/list'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { Pressable, type PressableProps, View } from 'react-native'
import { Text } from '../../components/text'
import { IconTile } from '../../internal/icon-tile'

const variantClasses: Record<ListContractVariant, string> = {
  outline: 'rounded-lg border border-border',
  plain: '',
}

export interface ListProps
  extends ListContractProps, Omit<PressableProps, 'children' | 'disabled'> {
  /** Content at the end of the row, such as buttons. In a row with `onPress` it is only read or decorative, such as a badge. */
  actions?: React.ReactNode
  className?: string
  /** The muted text under the title, up to two lines. */
  description?: React.ReactNode
  disabled?: boolean
  /** An icon, drawn in a frame of 32 points. */
  icon?: React.ReactNode
  /** Content before the icon, such as a `Checkbox`. */
  leading?: React.ReactNode
  /** Replaces the icon and its frame, such as a picture of 32 points. */
  media?: React.ReactNode
  title: React.ReactNode
}

/**
 * One row: an icon, a title, a description and a slot at the end. Use it as the `renderItem` of a `FlatList`.
 * With `onPress` the whole row is one button, or a link with `role="link"`.
 */
export function List({
  actions,
  className,
  description,
  disabled = false,
  icon,
  leading,
  media,
  onPress,
  title,
  variant = 'outline',
  ...props
}: ListProps): React.ReactElement {
  const pressable = Boolean(onPress)

  return (
    <Pressable
      accessible={pressable}
      className={cn(
        'min-h-11 w-full flex-row items-center gap-3 px-3 py-3',
        variantClasses[variant],
        pressable && 'active:bg-muted/50',
        disabled && 'opacity-64',
        className,
      )}
      role={pressable ? 'button' : undefined}
      {...props}
      disabled={disabled || !pressable}
      onPress={onPress}
    >
      {leading}
      {media ?? (icon ? <IconTile>{icon}</IconTile> : null)}
      <View accessible={!pressable} className="flex-1">
        <Text size="sm" truncate weight="medium">
          {title}
        </Text>
        {description ? (
          <Text foreground="muted" numberOfLines={2} size="sm">
            {description}
          </Text>
        ) : null}
      </View>
      {actions ? (
        <View className="shrink-0 flex-row items-center gap-1">{actions}</View>
      ) : null}
    </Pressable>
  )
}
