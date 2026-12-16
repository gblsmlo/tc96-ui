import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/primitives/checkbox'
import { fn } from 'storybook/test'
import {
  type CheckboxStoryArgs,
  checkboxArgs,
  LabeledCheckbox,
} from './checkbox-fixtures.tsx'

const meta = {
  title: 'Primitives/Checkbox/States',
  component: Checkbox,
  tags: ['!autodocs'],
  args: { ...checkboxArgs, onCheckedChange: fn() },
  argTypes: { render: { control: false } },
  render: (args) => <LabeledCheckbox {...args} />,
} satisfies Meta<CheckboxStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

/** The option is on; the user can uncheck it. */
export const Checked: Story = { args: { defaultChecked: true } }

/** Some of the options it stands for are on; a click checks it. */
export const Indeterminate: Story = { args: { indeterminate: true } }

/** The option cannot change now; the user cannot focus or toggle it. */
export const Disabled: Story = { args: { disabled: true } }

/** The value is shown but locked; the user can focus it but not toggle it. */
export const ReadOnly: Story = {
  args: { defaultChecked: true, readOnly: true },
}

/** The value is rejected; the user reads why and checks the box. */
export const Invalid: Story = {
  args: { 'aria-invalid': true, description: 'Check the box to continue.' },
}
