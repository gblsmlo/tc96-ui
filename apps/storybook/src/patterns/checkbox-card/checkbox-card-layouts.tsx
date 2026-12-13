import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { CheckboxCard } from '@tc96/patterns'
import type { CheckboxCardControls } from './checkbox-card-controls.ts'

interface ComposedCheckboxCardProps extends CheckboxCardControls {
  onCheckedChange?: (checked: boolean) => void
}

export const ComposedCheckboxCard = ({
  description,
  invalid,
  onCheckedChange,
  ...props
}: Readonly<ComposedCheckboxCardProps>) => (
  <CheckboxCard
    aria-invalid={invalid || undefined}
    description={description || undefined}
    onCheckedChange={onCheckedChange}
    {...props}
  />
)

export const sampleChannels = [
  { description: 'A message to your inbox', id: 'email', title: 'Email' },
  { description: 'A text message to your phone', id: 'sms', title: 'SMS' },
  {
    description: 'A notification on the mobile app',
    id: 'push',
    title: 'Push',
  },
] as const

interface StackedCardsFormationProps {
  onValueChange?: (value: string[]) => void
}

export const StackedCardsFormation = ({
  onValueChange,
}: Readonly<StackedCardsFormationProps>) => (
  <CheckboxGroup
    aria-label="Channels"
    className="items-stretch gap-2"
    defaultValue={['email']}
    onValueChange={onValueChange}
  >
    {sampleChannels.map((channel) => (
      <CheckboxCard
        description={channel.description}
        key={channel.id}
        title={channel.title}
        value={channel.id}
      />
    ))}
  </CheckboxGroup>
)
