import type { Meta, StoryObj } from '@storybook/react-native'
import { Empty } from './empty'
import { SampleEmpty } from './empty-fixtures'

const meta = {
  title: 'Primitives/Empty',
  component: Empty,
  render: (args) => <SampleEmpty {...args} />,
} satisfies Meta<typeof Empty>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
