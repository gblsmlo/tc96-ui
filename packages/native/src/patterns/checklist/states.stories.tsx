import type { Meta, StoryObj } from '@storybook/react-native'
import { Steps } from './checklist-fixtures'

const meta = {
  title: 'Patterns/Checklist/States',
  component: Steps,
} satisfies Meta<typeof Steps>

export default meta

type Story = StoryObj<typeof meta>

/** When the list has no item: only the field. */
export const Empty: Story = { args: { items: [] } }

/** When the person may look and not change. */
export const ReadOnly: Story = { args: { readOnly: true } }
