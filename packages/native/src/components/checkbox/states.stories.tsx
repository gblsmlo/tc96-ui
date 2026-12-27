import type { Meta, StoryObj } from '@storybook/react-native'
import { Checkbox } from './checkbox'
import { LabeledCheckbox } from './checkbox-fixtures'

const meta = {
  title: 'Primitives/Checkbox/States',
  component: Checkbox,
  render: (args) => <LabeledCheckbox {...args} />,
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

/** The option is on; the person can uncheck it. */
export const Checked: Story = { args: { defaultChecked: true } }

/** Some of the options it stands for are on. */
export const Indeterminate: Story = { args: { indeterminate: true } }

/** The option cannot change now; the person cannot toggle it. */
export const Disabled: Story = { args: { disabled: true } }

/** The value is rejected; the person reads why and checks the box. */
export const Invalid: Story = {
  args: { invalid: true },
  render: (args) => (
    <LabeledCheckbox {...args} description="Check the box to continue." />
  ),
}
