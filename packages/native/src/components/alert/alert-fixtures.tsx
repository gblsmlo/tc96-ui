import {
  type AlertVariant,
  alertVariantNames,
} from '@tc96/core/contracts/alert'
import { View } from 'react-native'
import { Button } from '../button'
import { Text } from '../text'
import {
  Alert,
  AlertAction,
  AlertDescription,
  type AlertProps,
  AlertTitle,
} from './alert'

const icons: Record<AlertVariant, { color: string; label: string }> = {
  default: { color: 'text-muted-foreground', label: 'Note' },
  error: { color: 'text-destructive', label: 'Error' },
  info: { color: 'text-info', label: 'Information' },
  success: { color: 'text-success', label: 'Success' },
  warning: { color: 'text-warning', label: 'Warning' },
}

export interface SampleAlertProps extends AlertProps {
  action?: boolean
  description?: boolean
  icon?: boolean
}

export const SampleAlert = ({
  action = false,
  description = true,
  icon = true,
  ...props
}: SampleAlertProps) => {
  const { color, label } = icons[props.variant ?? 'default']
  return (
    <Alert {...props}>
      {icon ? (
        <Text aria-label={label} className={color} size="sm" weight="bold">
          !
        </Text>
      ) : null}
      <AlertTitle>Storage almost full</AlertTitle>
      {description ? (
        <AlertDescription>
          Delete old files or upgrade your plan to keep uploading.
        </AlertDescription>
      ) : null}
      {action ? (
        <AlertAction>
          <Button size="sm">Upgrade</Button>
          <Button size="sm" variant="ghost">
            Dismiss
          </Button>
        </AlertAction>
      ) : null}
    </Alert>
  )
}

export const AlertVariantColumn = () => (
  <View className="gap-3">
    {alertVariantNames.map((variant) => (
      <SampleAlert key={variant} variant={variant} />
    ))}
  </View>
)
