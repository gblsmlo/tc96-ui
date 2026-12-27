import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from './button'
import { buttonArgs } from './button-fixtures'

const meta = {
  title: 'Primitives/Button/States',
  component: Button,
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

/** The action is not available yet; the person cannot press it. */
export const Disabled: Story = { args: { disabled: true } }

/** The action is running; the person waits and cannot press it again. */
export const Loading: Story = { args: { loading: true } }
