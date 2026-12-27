import type { Meta, StoryObj } from '@storybook/react-native'
import { Text } from './text'
import { textArgs } from './text-fixtures'

const meta = {
  title: 'Primitives/Text',
  component: Text,
  args: textArgs,
} satisfies Meta<typeof Text>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
