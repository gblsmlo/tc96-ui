import type { Meta, StoryObj } from '@storybook/react-native'
import { SelectProperty } from './select-property'
import { selectPropertyArgs, StatusRow } from './select-property-fixtures'

const meta = {
  title: 'Patterns/SelectProperty/States',
  component: SelectProperty,
  args: selectPropertyArgs,
  render: (args) => <StatusRow {...args} />,
} satisfies Meta<typeof SelectProperty>

export default meta

type Story = StoryObj<typeof meta>

/** Nothing was chosen yet. */
export const NoValue: Story = { args: { value: null } }

/** The person can clear the value from the list. */
export const Clearable: Story = { args: { emptyLabel: 'No status' } }

/** The value cannot change now. */
export const Disabled: Story = { args: { disabled: true } }

/** The person can see the value but not change it. */
export const ReadOnly: Story = { args: { readOnly: true } }
