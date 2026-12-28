import type { Meta, StoryObj } from '@storybook/react-native'
import { List } from './list'
import { listArgs } from './list-fixtures'

const meta = {
  title: 'Patterns/List/States',
  component: List,
  args: listArgs,
} satisfies Meta<typeof List>

export default meta

type Story = StoryObj<typeof meta>

/** The whole row is a button; the person presses anywhere on it. */
export const Pressable: Story = { args: { onPress: () => {} } }

/** The row cannot be opened now. */
export const Disabled: Story = {
  args: { disabled: true, onPress: () => {} },
}
