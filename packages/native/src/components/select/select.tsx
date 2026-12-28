import type {
  SelectItems,
  SelectSize,
  SelectTriggerContractProps,
} from '@tc96/core/contracts/select'
import { cn } from '@tc96/utils'
import * as React from 'react'
import {
  Pressable,
  type PressableProps,
  ScrollView,
  View,
  type ViewProps,
} from 'react-native'
import { BottomSheet } from '../../internal/bottom-sheet'
import { useFieldControl } from '../../internal/field-context'
import { LabelText } from '../../internal/label-text'
import { touchInset } from '../../internal/touch-inset'
import { useControlled } from '../../internal/use-controlled'
import { Text, type TextProps } from '../text/text'

interface SelectState {
  choose: (value: string) => void
  disabled: boolean | undefined
  label: string | undefined
  open: boolean
  setOpen: (open: boolean) => void
  value: string | null
}

const SelectContext = React.createContext<SelectState>({
  choose: () => {},
  disabled: undefined,
  label: undefined,
  open: false,
  setOpen: () => {},
  value: null,
})

export interface SelectProps {
  children?: React.ReactNode
  defaultOpen?: boolean
  defaultValue?: string | null
  disabled?: boolean
  /** The label of each value. Without it, the trigger shows the raw value. */
  items?: SelectItems
  onOpenChange?: (open: boolean) => void
  onValueChange?: (value: string) => void
  open?: boolean
  value?: string | null
}

const labelOf = (items: SelectItems | undefined, value: string) =>
  (Array.isArray(items)
    ? items.find((item) => item.value === value)?.label
    : (items as Record<string, string> | undefined)?.[value]) ?? value

/**
 * One choice from a list. The root holds the value and draws nothing: compose it with `SelectTrigger`, which shows a `SelectValue`, and `SelectPopup`, which holds the `SelectItem`s.
 */
export function Select({
  children,
  defaultOpen = false,
  defaultValue = null,
  disabled,
  items,
  onOpenChange,
  onValueChange,
  open: controlledOpen,
  value: controlledValue,
}: SelectProps): React.ReactElement {
  const [open, setOpen] = useControlled(
    controlledOpen,
    defaultOpen,
    onOpenChange,
  )
  const [value, setValue] = useControlled<string | null>(
    controlledValue,
    defaultValue,
    (next) => next !== null && onValueChange?.(next),
  )

  return (
    <SelectContext.Provider
      value={{
        choose: (next) => {
          if (next !== value) setValue(next)
          setOpen(false)
        },
        disabled,
        label: value === null ? undefined : labelOf(items, value),
        open,
        setOpen,
        value,
      }}
    >
      {children}
    </SelectContext.Provider>
  )
}

const triggerSizes: Record<SelectSize, string> = {
  default: 'min-h-9 px-3',
  lg: 'min-h-10 px-3',
  sm: 'min-h-8 px-2.5',
}

const triggerHeights: Record<SelectSize, number> = {
  default: 36,
  lg: 40,
  sm: 32,
}

export interface SelectTriggerProps
  extends
    SelectTriggerContractProps,
    Omit<PressableProps, 'children' | 'disabled'> {
  children?: React.ReactNode
  className?: string
  /** Draws the border of a wrong value. React Native has no invalid state for screen readers, so show the reason as text too. */
  invalid?: boolean
}

/** The button that opens the list. Inside a `Field` it takes its name, its hint and its states from it; elsewhere, name it with `aria-label`. */
export function SelectTrigger({
  children,
  className,
  invalid: ownInvalid,
  size = 'default',
  ...props
}: SelectTriggerProps): React.ReactElement {
  const select = React.useContext(SelectContext)
  const field = useFieldControl(() => select.setOpen(true), select.disabled)
  const { disabled } = field
  const invalid = ownInvalid ?? field.invalid
  const name = props['aria-label'] ?? field.label

  return (
    <Pressable
      accessibilityHint={field.hint}
      accessibilityState={{ disabled, expanded: select.open }}
      // A name replaces the text inside, so the chosen option has to be the value.
      accessibilityValue={name ? { text: select.label } : undefined}
      className={cn(
        'w-full flex-row items-center justify-between gap-2 rounded-lg border bg-background shadow-(shadow:--input-shadow) dark:bg-input/32',
        invalid
          ? 'border-destructive/36 active:border-destructive/64'
          : 'border-input active:border-ring',
        triggerSizes[size],
        disabled && 'opacity-64 shadow-none',
        className,
      )}
      hitSlop={touchInset(triggerHeights[size])}
      role="combobox"
      {...props}
      aria-label={name}
      disabled={disabled}
      onPress={(event) => {
        props.onPress?.(event)
        select.setOpen(true)
      }}
    >
      {children}
      <View className="-mt-1 size-2 rotate-45 border-muted-foreground border-r-[1.5px] border-b-[1.5px]" />
    </Pressable>
  )
}

export interface SelectValueProps extends Omit<TextProps, 'children'> {
  placeholder?: string
}

/** The label of the chosen option, or the muted `placeholder` while there is none. */
export function SelectValue({
  className,
  placeholder,
  ...props
}: SelectValueProps): React.ReactElement {
  const { label } = React.useContext(SelectContext)
  return (
    <Text
      className={cn('flex-1', className)}
      foreground={label === undefined ? 'muted' : 'base'}
      truncate
      {...props}
    >
      {label ?? placeholder}
    </Text>
  )
}

export interface SelectPopupProps extends ViewProps {
  className?: string
}

/** The list of options, on the bottom edge of the screen. A press outside closes it. */
export function SelectPopup({
  children,
  ...props
}: SelectPopupProps): React.ReactElement {
  const { open, setOpen } = React.useContext(SelectContext)
  return (
    <BottomSheet
      dismissible
      onClose={() => setOpen(false)}
      open={open}
      {...props}
    >
      <ScrollView
        className="grow-0"
        contentContainerClassName="p-2 pb-safe-or-6"
        role="radiogroup"
      >
        {children}
      </ScrollView>
    </BottomSheet>
  )
}

export interface SelectItemProps extends Omit<
  PressableProps,
  'children' | 'disabled'
> {
  children?: React.ReactNode
  className?: string
  disabled?: boolean
  value: string
}

/** One option. A check marks the chosen one. */
export function SelectItem({
  children,
  className,
  disabled = false,
  value,
  ...props
}: SelectItemProps): React.ReactElement {
  const select = React.useContext(SelectContext)
  const chosen = select.value === value

  return (
    <Pressable
      accessibilityState={{ checked: chosen, disabled }}
      className={cn(
        'min-h-11 flex-row items-center justify-between gap-4 rounded-lg px-3 py-2 active:bg-accent',
        disabled && 'opacity-64',
        className,
      )}
      role="radio"
      {...props}
      disabled={disabled}
      onPress={(event) => {
        props.onPress?.(event)
        select.choose(value)
      }}
    >
      <View className="shrink flex-row items-center gap-2">
        <LabelText numberOfLines={undefined} weight="normal">
          {children}
        </LabelText>
      </View>
      {chosen && (
        <View className="-mt-1 h-3 w-1.5 rotate-45 border-popover-foreground border-r-2 border-b-2" />
      )}
    </Pressable>
  )
}
