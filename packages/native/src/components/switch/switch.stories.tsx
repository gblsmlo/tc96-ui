import type { Meta, StoryObj } from '@storybook/react-native'
import { Switch } from './switch'
import { switchArgs } from './switch-fixtures'

const meta = {
  title: 'Primitives/Switch',
  component: Switch,
  args: switchArgs,
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
