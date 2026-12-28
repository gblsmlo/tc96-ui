import type { Meta, StoryObj } from '@storybook/react-native'
import { Empty } from './empty'
import { SampleEmpty } from './empty-fixtures'

const meta = {
  title: 'Primitives/Empty/Variants',
  component: Empty,
} satisfies Meta<typeof Empty>

export default meta

type Story = StoryObj<typeof meta>

/** When the picture stands on its own, with no frame. */
export const BareMedia: Story = {
  render: (args) => <SampleEmpty {...args} media="default" />,
}
