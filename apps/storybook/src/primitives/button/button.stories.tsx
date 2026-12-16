import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { buttonArgs } from './button-fixtures.ts'

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: buttonArgs,
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  parameters: {
    controls: {
      include: ['variant', 'size', 'loading', 'disabled', 'children'],
    },
  },
}
