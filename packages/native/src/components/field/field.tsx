import type { FieldContractProps } from '@tc96/core/contracts/field'
import { cn } from '@tc96/utils'
import * as React from 'react'
import { Pressable, View, type ViewProps } from 'react-native'
import {
  FieldContext,
  type FieldText,
  useFieldText,
} from '../../internal/field-context'
import { Text, type TextProps } from '../text/text'

export interface FieldProps extends FieldContractProps, ViewProps {
  className?: string
}

/**
 * Groups one control with its label, description and error, and gives them to it: the label names the control, and the error or the description is its hint.
 * `disabled` and `invalid` reach the control and the parts.
 */
export function Field({
  className,
  disabled = false,
  invalid = false,
  ...props
}: FieldProps): React.ReactElement {
  const activate = React.useRef<(() => void) | undefined>(undefined)
  const [texts, setTexts] = React.useState<Partial<Record<FieldText, string>>>(
    {},
  )
  const setText = React.useCallback(
    (part: FieldText, text: string | undefined) =>
      setTexts((current) =>
        current[part] === text ? current : { ...current, [part]: text },
      ),
    [],
  )
  const field = React.useMemo(
    () => ({ activate, disabled, invalid, setText, texts }),
    [disabled, invalid, setText, texts],
  )

  return (
    <FieldContext.Provider value={field}>
      <View className={cn('w-full gap-2', className)} {...props} />
    </FieldContext.Provider>
  )
}

export interface FieldLabelProps extends ViewProps {
  children?: React.ReactNode
  className?: string
}

/**
 * The visible name of the control. Pressing it focuses an `Input` and toggles a `Checkbox`.
 * Wrap a `Checkbox` in it to make the whole row the touch target.
 */
export function FieldLabel({
  children,
  className,
  ...props
}: FieldLabelProps): React.ReactElement {
  const field = React.useContext(FieldContext)
  const items = React.Children.toArray(children)
  const wrapsControl = items.some((child) => React.isValidElement(child))
  useFieldText('label', children)

  return (
    <Pressable
      accessible={false}
      className={cn(
        'flex-row items-center gap-2 self-start',
        wrapsControl && 'min-h-11',
        className,
      )}
      disabled={field?.disabled}
      onPress={() => field?.activate.current?.()}
      {...props}
    >
      {items.map((child) =>
        typeof child === 'string' || typeof child === 'number' ? (
          <Text
            className={cn('shrink', field?.disabled && 'opacity-64')}
            key={child}
            weight="medium"
          >
            {child}
          </Text>
        ) : (
          child
        ),
      )}
    </Pressable>
  )
}

/** Help text under the control. */
export function FieldDescription(props: TextProps): React.ReactElement {
  useFieldText('description', props.children)
  return <Text foreground="muted" size="xs" {...props} />
}

/** The reason the value is wrong. Renders only while the field is `invalid`; Android announces it when it appears. */
export function FieldError(props: TextProps): React.ReactElement | null {
  const invalid = React.useContext(FieldContext)?.invalid ?? false
  useFieldText('error', invalid ? props.children : undefined)
  if (!invalid) return null
  return (
    <Text
      aria-live="polite"
      foreground="destructive"
      role="alert"
      size="xs"
      {...props}
    />
  )
}
