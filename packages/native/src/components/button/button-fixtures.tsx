import { buttonVariantNames } from '@tc96/core/contracts/button'
import { View } from 'react-native'
import { Text } from '../text'
import { Button, type ButtonProps } from './button'

export const buttonArgs = { children: 'Save' }

export const buttonTextSizes = [
  'sm',
  'default',
  'lg',
  'xl',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['size']>>

export const buttonIconSizes = [
  'icon-sm',
  'icon',
  'icon-lg',
  'icon-xl',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['size']>>

export const AddIcon = () => (
  <Text foreground="inherit" leading="none" size="xl">
    +
  </Text>
)

export const ButtonVariantColumn = (props: ButtonProps) => (
  <View className="gap-3">
    {buttonVariantNames.map((variant) => (
      <Button {...props} key={variant} variant={variant}>
        {variant}
      </Button>
    ))}
  </View>
)

export const ButtonSizeColumn = (props: ButtonProps) => (
  <View className="gap-3">
    {buttonTextSizes.map((size) => (
      <Button {...props} key={size} size={size}>
        {size}
      </Button>
    ))}
    {buttonIconSizes.map((size) => (
      <Button {...props} aria-label={`Add (${size})`} key={size} size={size}>
        <AddIcon />
      </Button>
    ))}
  </View>
)
