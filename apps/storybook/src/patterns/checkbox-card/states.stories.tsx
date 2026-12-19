import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxCard } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { CheckboxCardCanvas, checkboxCardArgs } from './checkbox-card-fixtures'

const meta = {
  args: { ...checkboxCardArgs, onCheckedChange: fn() },
  component: CheckboxCard,
  decorators: [CheckboxCardCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/CheckboxCard/States',
} satisfies Meta<typeof CheckboxCard>

export default meta

type Story = StoryObj<typeof meta>

/** The card starts checked; the user can still uncheck it. */
export const Checked: Story = {
  args: { defaultChecked: true },
}

/** The card cannot be checked or unchecked. */
export const Disabled: Story = {
  args: { disabled: true },
}

/** The checkbox is marked invalid. */
export const Invalid: Story = {
  args: { 'aria-invalid': true },
}

/** The checkbox is required before the form can go on. */
export const Required: Story = {
  args: { required: true },
}
