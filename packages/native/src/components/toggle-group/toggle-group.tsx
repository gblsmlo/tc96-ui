import type {
  ToggleGroupContractProps,
  ToggleGroupSize,
  ToggleGroupVariant,
} from '@tc96/core/contracts/toggle-group'
import { cn } from '@tc96/utils'
import * as React from 'react'
import {
  Pressable,
  type PressableProps,
  View,
  type ViewProps,
} from 'react-native'
import { LabelText } from '../../internal/label-text'
import { TextClassContext } from '../../internal/text-class-context'
import { touchInset } from '../../internal/touch-inset'
import { useControlled } from '../../internal/use-controlled'

interface ToggleGroupState {
  disabled: boolean
  pressed: readonly string[]
  size: ToggleGroupSize
  toggle: (value: string) => void
  variant: ToggleGroupVariant
}

const ToggleGroupContext = React.createContext<ToggleGroupState>({
  disabled: false,
  pressed: [],
  size: 'default',
  toggle: () => {},
  variant: 'default',
})

const EdgeContext = React.createContext({ first: true, last: true })

export interface ToggleGroupProps extends ToggleGroupContractProps, ViewProps {
  className?: string
}

/**
 * A row of `ToggleGroupItem`s where one is pressed at a time, or several with `multiple`. Name it with `aria-label`.
 * `value` is always a list. A press on a pressed item releases it, so the list can be empty.
 * `outline` joins the items, its direct children, into one bordered strip.
 */
export function ToggleGroup({
  children,
  className,
  defaultValue = [],
  disabled = false,
  multiple = false,
  onValueChange,
  size = 'default',
  value,
  variant = 'default',
  ...props
}: ToggleGroupProps): React.ReactElement {
  const [pressed, change] = useControlled<readonly string[]>(
    value,
    defaultValue,
    (next) => onValueChange?.([...next]),
  )
  const toggle = (item: string) => {
    if (pressed.includes(item)) change(pressed.filter((one) => one !== item))
    else change(multiple ? [...pressed, item] : [item])
  }
  const items = React.Children.toArray(children)

  return (
    <ToggleGroupContext.Provider
      value={{ disabled, pressed, size, toggle, variant }}
    >
      <View
        className={cn(
          'flex-row self-start',
          variant === 'default' && 'flex-wrap gap-0.5',
          className,
        )}
        role="group"
        {...props}
      >
        {items.map((item, index) => (
          <EdgeContext.Provider
            key={React.isValidElement(item) ? item.key : index}
            value={{ first: index === 0, last: index === items.length - 1 }}
          >
            {item}
          </EdgeContext.Provider>
        ))}
      </View>
    </ToggleGroupContext.Provider>
  )
}

const itemSizes: Record<ToggleGroupSize, string> = {
  default: 'min-h-9 min-w-9 px-2',
  lg: 'min-h-10 min-w-10 px-2.5',
  sm: 'min-h-8 min-w-8 px-1.5',
}

const itemHeights: Record<ToggleGroupSize, number> = {
  default: 36,
  lg: 40,
  sm: 32,
}

export interface ToggleGroupItemProps extends Omit<
  PressableProps,
  'children' | 'disabled'
> {
  children?: React.ReactNode
  className?: string
  disabled?: boolean
  value: string
}

/** One toggle of a `ToggleGroup`. A string becomes its label; an item that holds only an icon needs `aria-label`. */
export function ToggleGroupItem({
  children,
  className,
  disabled: ownDisabled = false,
  value,
  ...props
}: ToggleGroupItemProps): React.ReactElement {
  const group = React.useContext(ToggleGroupContext)
  const { first, last } = React.useContext(EdgeContext)
  const active = group.pressed.includes(value)
  const disabled = ownDisabled || group.disabled
  const joined = group.variant === 'outline'
  const inset = touchInset(itemHeights[group.size])

  return (
    <TextClassContext.Provider
      value={active ? 'text-accent-foreground' : 'text-foreground'}
    >
      <Pressable
        accessibilityState={{ disabled, selected: active }}
        className={cn(
          'flex-row items-center justify-center gap-2 rounded-lg border active:bg-accent',
          itemSizes[group.size],
          joined
            ? 'border-input bg-background dark:bg-input/32'
            : 'border-transparent',
          joined && !first && 'rounded-l-none border-l-0',
          joined && !last && 'rounded-r-none',
          active && 'bg-input/64 dark:bg-input',
          disabled && 'opacity-64',
          className,
        )}
        hitSlop={{ bottom: inset, top: inset }}
        role="button"
        {...props}
        disabled={disabled}
        onPress={(event) => {
          props.onPress?.(event)
          group.toggle(value)
        }}
      >
        <LabelText>{children}</LabelText>
      </Pressable>
    </TextClassContext.Provider>
  )
}
