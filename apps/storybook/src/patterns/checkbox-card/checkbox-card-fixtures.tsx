import type { Decorator } from '@storybook/react-vite'
import { CheckboxCard, type CheckboxCardProps } from '@tc96/patterns'
import { CheckboxGroup } from '@tc96/primitives/checkbox-group'

export const checkboxCardArgs = {
  description: 'Describe what checking the box does.',
  title: 'Label text',
} satisfies Pick<CheckboxCardProps, 'description' | 'title'>

export const sampleChannels = [
  { description: 'A message to your inbox', id: 'email', title: 'Email' },
  { description: 'A text message to your phone', id: 'sms', title: 'SMS' },
  {
    description: 'A notification on the mobile app',
    id: 'push',
    title: 'Push',
  },
] as const

export const CheckboxCardCanvas: Decorator = (Story) => (
  <div className="w-96 max-w-full">
    <Story />
  </div>
)

export const StackedCards = ({
  onValueChange,
}: Readonly<{
  onValueChange?: (value: string[]) => void
}>) => (
  <CheckboxGroup
    aria-label="Channels"
    className="items-stretch gap-2"
    defaultValue={['email']}
    onValueChange={onValueChange}
  >
    <CheckboxCard
      description="A message to your inbox"
      title="Email"
      value="email"
    />
    <CheckboxCard
      description="A text message to your phone"
      title="SMS"
      value="sms"
    />
    <CheckboxCard
      description="A notification on the mobile app"
      title="Push"
      value="push"
    />
  </CheckboxGroup>
)
