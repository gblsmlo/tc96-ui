import type { ComposerContractProps } from '@tc96/core/contracts/composer'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { TextInput, type TextInputProps, View } from 'react-native'
import { Button } from '../../components/button'

const SendArrow = () => (
  <View className="size-4 items-center">
    <View className="absolute top-0.5 h-3 border-primary-foreground border-l-[1.5px]" />
    <View className="absolute top-1 size-2 rotate-45 border-primary-foreground border-t-[1.5px] border-l-[1.5px]" />
  </View>
)

export interface ComposerProps
  extends
    ComposerContractProps,
    Omit<
      TextInputProps,
      | 'defaultValue'
      | 'editable'
      | 'multiline'
      | 'onChangeText'
      | 'onSubmitEditing'
      | 'value'
    > {
  /** Buttons before the text, such as one that attaches a file. */
  actions?: React.ReactNode
  'aria-label': string
  /** Classes of the frame. */
  className?: string
  /** Receives the text with no space around it. The composer keeps the draft: clear it here. */
  onSubmit: (text: string) => void
  onValueChange: (value: string) => void
  ref?: React.Ref<React.ComponentRef<typeof TextInput>>
  /** Replaces the arrow of the button that sends. */
  submitIcon?: React.ReactNode
  /** Names the button that sends. */
  submitLabel: string
  value: string
}

/**
 * A field for a message, which grows with the text up to five lines, and the button that sends it.
 * The return key adds a line: only the button sends.
 */
export function Composer({
  accessibilityState,
  actions,
  allowEmpty = false,
  className,
  disabled = false,
  onBlur,
  onFocus,
  onSubmit,
  onValueChange,
  submitDisabled = false,
  submitIcon = <SendArrow />,
  submitLabel,
  value,
  ...props
}: ComposerProps): React.ReactElement {
  const [focused, setFocused] = React.useState(false)
  const text = value.trim()

  return (
    <View
      className={cn(
        'flex-row items-end gap-2 rounded-xl border bg-background p-[7px] shadow-(shadow:--input-shadow) dark:bg-input/32',
        focused ? 'border-ring' : 'border-input',
        disabled && 'opacity-64 shadow-none',
        className,
      )}
    >
      {actions ? (
        <View className="min-h-9 flex-row items-center gap-1">{actions}</View>
      ) : null}
      <TextInput
        accessibilityState={{ ...accessibilityState, disabled }}
        className="max-h-30 min-h-9 flex-1 px-1 py-2 text-[16px] text-foreground"
        placeholderTextColorClassName="accent-muted-foreground/72"
        textAlignVertical="center"
        {...props}
        editable={!disabled}
        multiline
        onBlur={(event) => {
          setFocused(false)
          onBlur?.(event)
        }}
        onChangeText={onValueChange}
        onFocus={(event) => {
          setFocused(true)
          onFocus?.(event)
        }}
        value={value}
      />
      <Button
        aria-label={submitLabel}
        className="self-end"
        disabled={disabled || submitDisabled || (!allowEmpty && !text)}
        onPress={() => onSubmit(text)}
        size="icon"
      >
        {submitIcon}
      </Button>
    </View>
  )
}
