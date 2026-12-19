import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxCard } from '@tc96/patterns'
import { fn } from 'storybook/test'

const meta = {
  args: {
    description: 'Describe what checking the box does.',
    onCheckedChange: fn(),
    title: 'Label text',
  },
  component: CheckboxCard,
  decorators: [
    (Story) => (
      <div className="w-96 max-w-full">
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  title: 'Patterns/CheckboxCard',
} satisfies Meta<typeof CheckboxCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
