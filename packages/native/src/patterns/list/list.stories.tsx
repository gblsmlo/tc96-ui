import type { Meta, StoryObj } from '@storybook/react-native'
import { List } from './list'
import { listArgs } from './list-fixtures'

const meta = {
  title: 'Patterns/List',
  component: List,
  args: listArgs,
} satisfies Meta<typeof List>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
