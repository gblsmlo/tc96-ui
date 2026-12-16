import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { buttonArgs, disabledArgs, loadingArgs } from './button-fixtures.ts'

const meta = {
  title: 'Primitives/Button/States',
  component: Button,
  tags: ['!autodocs'],
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Disabled: Story = {
  args: disabledArgs,
  parameters: {
    docs: {
      description: {
        story:
          'The button cannot be focused or clicked. Explain why next to it when the reason is not obvious.',
      },
    },
  },
}

export const Loading: Story = {
  args: loadingArgs,
  parameters: {
    docs: {
      description: {
        story:
          'The label keeps its width under the spinner. The user cannot act on the button until the work ends.',
      },
    },
  },
}
