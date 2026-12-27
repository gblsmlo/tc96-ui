import { View } from 'react-native'
import { Text } from '../text'
import { Checkbox, type CheckboxProps } from './checkbox'

export const checkboxLabel = 'Send me product updates'

export type LabeledCheckboxProps = CheckboxProps & { description?: string }

export const LabeledCheckbox = ({
  description,
  ...props
}: LabeledCheckboxProps) => (
  <View className="min-h-11 flex-row items-center gap-2 pl-3">
    <Checkbox aria-label={checkboxLabel} {...props} />
    <View className="shrink">
      <Text size="sm" weight="medium">
        {checkboxLabel}
      </Text>
      {description ? (
        <Text foreground="muted" size="xs">
          {description}
        </Text>
      ) : null}
    </View>
  </View>
)
