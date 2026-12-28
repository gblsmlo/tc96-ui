import type { Meta, StoryObj } from '@storybook/react-native'
import { Button } from './button'
import { buttonArgs } from './button-fixtures'

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: buttonArgs,
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
