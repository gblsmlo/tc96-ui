import type { Meta, StoryObj } from '@storybook/react-native'
import { Feed } from './activity-fixtures'

const meta = {
  title: 'Patterns/Activity',
  component: Feed,
} satisfies Meta<typeof Feed>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
