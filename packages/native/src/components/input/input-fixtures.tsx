import { inputSizeNames } from '@tc96/core/contracts/input'
import { View } from 'react-native'
import { Text } from '../text'
import { Input, type InputProps } from './input'

export const inputLabel = 'Email'

export const inputArgs = { placeholder: 'ana@example.com' }

export type LabeledInputProps = InputProps & { error?: string; label?: string }

export const LabeledInput = ({
  error,
  label = inputLabel,
  ...props
}: LabeledInputProps) => (
  <View className="gap-2">
    <Text size="sm" weight="medium">
      {label}
    </Text>
    <Input aria-label={label} invalid={Boolean(error)} {...props} />
    {error ? (
      <Text foreground="destructive" size="sm">
        {error}
      </Text>
    ) : null}
  </View>
)

export const InputSizeColumn = (props: InputProps) => (
  <View className="gap-3">
    {inputSizeNames.map((size) => (
      <LabeledInput {...props} key={size} label={size} size={size} />
    ))}
  </View>
)
