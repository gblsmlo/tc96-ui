import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxCard } from '@tc96/patterns'
import { CheckboxGroup } from '@tc96/primitives/checkbox-group'
import { fn } from 'storybook/test'
import { CheckboxCardCanvas, checkboxCardArgs } from './checkbox-card-fixtures'

const meta = {
  args: { ...checkboxCardArgs, onCheckedChange: fn() },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/CheckboxCard/Layouts',
} satisfies Meta<typeof CheckboxCard>

export default meta

type Story = StoryObj<typeof meta>

/** Leaves the description off, so the card shows only the title. */
export const WithoutDescription: Story = {
  args: { description: undefined },
}

/** Stacks several cards in a group, each with its own value. */
export const StackedCards: Story = {
  render: () => (
    <CheckboxGroup
      aria-label="Channels"
      className="items-stretch gap-2"
      defaultValue={['email']}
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
  ),
}
