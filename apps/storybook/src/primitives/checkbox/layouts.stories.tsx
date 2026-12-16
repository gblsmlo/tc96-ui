import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/primitives/checkbox'
import { fn } from 'storybook/test'
import {
  CheckboxInField,
  type CheckboxStoryArgs,
  checkboxArgs,
  checkboxLabel,
  LabeledCheckbox,
} from './checkbox-fixtures.tsx'

const meta = {
  title: 'Primitives/Checkbox/Layouts',
  component: Checkbox,
  tags: ['!autodocs'],
  args: { ...checkboxArgs, onCheckedChange: fn() },
  argTypes: { render: { control: false } },
  render: (args) => <LabeledCheckbox {...args} />,
} satisfies Meta<CheckboxStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** When the label alone does not say what checking the box does. */
export const WithDescription: Story = {
  args: { description: 'We send one email a month.' },
}

/** When the row around it already says what it selects, such as a table row. */
export const WithoutLabel: Story = {
  render: ({ description: _description, onSubmit: _onSubmit, ...args }) => (
    <Checkbox {...args} aria-label={checkboxLabel} />
  ),
}

/** Inside a form field, with its description and its error message. */
export const InField: Story = {
  render: ({ description: _description, onSubmit: _onSubmit, ...args }) => (
    <CheckboxInField {...args} />
  ),
}
