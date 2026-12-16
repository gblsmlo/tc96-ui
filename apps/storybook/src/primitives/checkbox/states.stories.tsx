import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/primitives/checkbox'
import { checkboxArgs, renderLabelledCheckbox } from './checkbox-fixtures.tsx'
import { InvalidCheckbox } from './checkbox-layouts.tsx'

const meta = {
  args: checkboxArgs,
  component: Checkbox,
  render: renderLabelledCheckbox,
  tags: ['!autodocs'],
  title: 'Primitives/Checkbox/States',
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

/** Use for an option that is on from the start; the user can still uncheck it. */
export const Checked: Story = {
  args: { defaultChecked: true },
}

/** Use when the box stands for a group that is partly selected; a click still reports the new value. */
export const Indeterminate: Story = {
  args: { indeterminate: true },
}

/** Use when the option is unavailable; the user cannot focus or change it. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** Use to show a value the user can read but not change. */
export const ReadOnly: Story = {
  args: { defaultChecked: true, readOnly: true },
}

/** Use when the value is wrong; the message under the label tells the user how to fix it, and the box can still be toggled. */
export const Invalid: Story = {
  render: () => <InvalidCheckbox />,
}
