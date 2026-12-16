import {
  CheckCircleIcon,
  InfoIcon,
  type Icon as PhosphorIcon,
  WarningCircleIcon,
  WarningIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  AlertAction,
  AlertDescription,
  type AlertProps,
  AlertTitle,
} from '@tc96/primitives/alert'
import { Button } from '@tc96/primitives/button'

type AlertVariantName = NonNullable<AlertProps['variant']>

export const alertTitle = 'Storage almost full'
export const alertDescription =
  'Delete old files or upgrade your plan to keep uploading.'
export const alertSecondParagraph = 'Uploads stop when the storage is full.'

const alertStatusIcons: Record<
  AlertVariantName,
  { icon: PhosphorIcon; label: string }
> = {
  default: { icon: InfoIcon, label: 'Note' },
  error: { icon: WarningCircleIcon, label: 'Error' },
  info: { icon: InfoIcon, label: 'Information' },
  success: { icon: CheckCircleIcon, label: 'Success' },
  warning: { icon: WarningIcon, label: 'Warning' },
}

export const AlertStatusIcon = ({
  variant = 'default',
}: {
  variant?: AlertVariantName
}) => {
  const { icon: Icon, label } = alertStatusIcons[variant]
  return <Icon aria-label={label} role="img" />
}

interface AlertPartsProps {
  action?: boolean
  description?: boolean
  icon?: boolean
  onConfirm?: () => void
  onDismiss?: () => void
  title?: boolean
  variant?: AlertVariantName
}

export const AlertParts = ({
  action = false,
  description = true,
  icon = true,
  onConfirm,
  onDismiss,
  title = true,
  variant = 'default',
}: AlertPartsProps) => (
  <>
    {icon ? <AlertStatusIcon variant={variant} /> : null}
    {title ? <AlertTitle>{alertTitle}</AlertTitle> : null}
    {description ? (
      <AlertDescription>{alertDescription}</AlertDescription>
    ) : null}
    {action ? (
      <AlertAction>
        <Button onClick={onDismiss} size="sm" variant="ghost">
          Dismiss
        </Button>
        <Button onClick={onConfirm} size="sm">
          Upgrade
        </Button>
      </AlertAction>
    ) : null}
  </>
)

export const AlertStackedParagraphs = () => (
  <>
    <AlertStatusIcon />
    <AlertTitle>{alertTitle}</AlertTitle>
    <AlertDescription>
      <p>{alertDescription}</p>
      <p>{alertSecondParagraph}</p>
    </AlertDescription>
  </>
)

export const AlertCanvas: Decorator = (Story) => (
  <div className="w-lg max-w-full">
    <Story />
  </div>
)

export const alertArgs = { children: <AlertParts /> }
