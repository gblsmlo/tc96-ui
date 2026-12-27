import type { Meta, StoryObj } from '@storybook/react-native'
import { Card } from './card'
import { SampleCard } from './card-fixtures'

const meta = {
  title: 'Primitives/Card',
  component: Card,
  render: (args) => <SampleCard {...args} />,
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
