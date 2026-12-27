import type { Meta, StoryObj } from '@storybook/react-native'
import { Switch } from './switch'
import { switchArgs } from './switch-fixtures'

const meta = {
  title: 'Primitives/Switch/States',
  component: Switch,
  args: switchArgs,
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

/** The setting is on; the person turns it off. */
export const Checked: Story = { args: { defaultChecked: true } }

/** The setting cannot change now. */
export const Disabled: Story = { args: { disabled: true } }

/** The setting is on and cannot change now. */
export const DisabledChecked: Story = {
  args: { defaultChecked: true, disabled: true },
}
