import type { InputSize } from '@tc96/core/contracts/input'
import type { SearchInputContractProps } from '@tc96/core/contracts/search-input'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { View } from 'react-native'
import { Input, type InputProps } from '../../components/input'
import { FieldContext } from '../../internal/field-context'

const insets: Record<InputSize, { icon: string; input: string }> = {
  default: { icon: 'start-3', input: 'ps-8.5' },
  lg: { icon: 'start-3', input: 'ps-8.5' },
  sm: { icon: 'start-2.5', input: 'ps-7.5' },
}

const Magnifier = () => (
  <View className="size-4">
    <View className="size-3 rounded-full border-[1.5px] border-foreground/80" />
    <View className="absolute start-[9.5px] top-[11.5px] w-1.5 rotate-45 border-foreground/80 border-t-[1.5px]" />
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
  const field = React.useContext(FieldContext)
  const disabled = props.disabled ?? field?.disabled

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
        className={cn('absolute', inset.icon, disabled && 'opacity-64')}
        pointerEvents="none"
      >
        {icon}
      </View>
    </View>
  )
}
