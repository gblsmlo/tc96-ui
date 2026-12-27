import type { InputSize } from '@tc96/core/contracts/input'
import type { SearchInputContractProps } from '@tc96/core/contracts/search-input'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { View } from 'react-native'
import { Input, type InputProps } from '../../components/input'

const insets: Record<InputSize, { icon: string; input: string }> = {
  default: { icon: 'start-3', input: 'ps-9' },
  lg: { icon: 'start-3', input: 'ps-9' },
  sm: { icon: 'start-2.5', input: 'ps-8' },
}

const Magnifier = () => (
  <View className="size-4">
    <View className="size-3 rounded-full border-2 border-muted-foreground" />
    <View className="absolute end-0 bottom-0.5 h-0.5 w-1.5 rotate-45 rounded-full bg-muted-foreground" />
  </View>
)

export interface SearchInputProps extends SearchInputContractProps, InputProps {
  /** Replaces the magnifying glass. */
  icon?: React.ReactNode
}

/**
 * A search field with a magnifying glass at the start. Name it with `aria-label`.
 * The keyboard shows its search key, which calls `onSubmitEditing`. `outline` drops the background, for a field over another surface.
 */
export function SearchInput({
  className,
  icon = <Magnifier />,
  size = 'default',
  variant = 'default',
  ...props
}: SearchInputProps): React.ReactElement {
  const inset = insets[size]

  return (
    <View className="w-full justify-center">
      <Input
        accessibilityRole="search"
        autoCapitalize="none"
        autoCorrect={false}
        className={cn(
          inset.input,
          variant === 'outline' && 'bg-transparent dark:bg-transparent',
          className,
        )}
        clearButtonMode="while-editing"
        enterKeyHint="search"
        size={size}
        {...props}
      />
      <View
        aria-hidden
        className={cn('absolute', inset.icon)}
        pointerEvents="none"
      >
        {icon}
      </View>
    </View>
  )
}
