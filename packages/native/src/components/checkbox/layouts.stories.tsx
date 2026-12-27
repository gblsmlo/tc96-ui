import type { Meta, StoryObj } from '@storybook/react-native'
import { Checkbox } from './checkbox'
import { checkboxLabel, LabeledCheckbox } from './checkbox-fixtures'

const meta = {
  title: 'Primitives/Checkbox/Layouts',
  component: Checkbox,
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

/** When the label alone does not say what checking the box does. */
export const WithDescription: Story = {
  render: (args) => (
    <LabeledCheckbox {...args} description="We send one email a month." />
  ),
}

/** When the row around it already says what it selects. */
export const WithoutLabel: Story = { args: { 'aria-label': checkboxLabel } }
