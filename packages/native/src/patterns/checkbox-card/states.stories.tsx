import type { Meta, StoryObj } from '@storybook/react-native'
import { CheckboxCard } from './checkbox-card'
import { checkboxCardArgs } from './checkbox-card-fixtures'

const meta = {
  title: 'Patterns/CheckboxCard/States',
  component: CheckboxCard,
  args: checkboxCardArgs,
} satisfies Meta<typeof CheckboxCard>

export default meta

type Story = StoryObj<typeof meta>

/** The option is on; the person presses anywhere on the card to turn it off. */
export const Checked: Story = { args: { defaultChecked: true } }

/** Some of the options under this one are on. */
export const Indeterminate: Story = { args: { indeterminate: true } }

/** The option cannot change now. */
export const Disabled: Story = { args: { disabled: true } }
