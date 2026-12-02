import type { Meta, StoryObj } from '@storybook/react-vite'
import { Signup2 } from '@tc96/ui/blocks/application/auth/signup-2'
import { fn } from 'storybook/test'

const meta = {
  args: {
    onSubmit: fn(),
    passwordMinLength: 8,
    passwordSuggestions: ['lowercase', 'uppercase', 'number', 'symbol'],
  },
  component: Signup2,
  parameters: { layout: 'fullscreen' },
  title: 'Blocks/Application/Auth/Register/Register2',
} satisfies Meta<typeof Signup2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Signup2',
}
