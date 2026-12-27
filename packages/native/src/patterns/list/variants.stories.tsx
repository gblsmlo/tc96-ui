import type { Meta, StoryObj } from '@storybook/react-native'
import { List } from './list'
import { listArgs } from './list-fixtures'

const meta = {
  title: 'Patterns/List/Variants',
  component: List,
  args: listArgs,
} satisfies Meta<typeof List>

export default meta

type Story = StoryObj<typeof meta>

/** For rows inside a surface that already has a border. */
export const Plain: Story = { args: { variant: 'plain' } }
