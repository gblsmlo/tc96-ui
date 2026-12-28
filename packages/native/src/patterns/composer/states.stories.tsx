import type { Meta, StoryObj } from '@storybook/react-native'
import { Draft } from './composer-fixtures'

const meta = {
  title: 'Patterns/Composer/States',
  component: Draft,
} satisfies Meta<typeof Draft>

export default meta

type Story = StoryObj<typeof meta>

/** When the person cannot write here. */
export const Disabled: Story = { args: { disabled: true } }

/** When the last message is still on its way: the person writes, and cannot send. */
export const SubmitDisabled: Story = {
  args: { submitDisabled: true, value: 'And one more thing' },
}
