import type { Meta, StoryObj } from '@storybook/react-native'
import { Empty } from './empty'
import { SampleEmpty } from './empty-fixtures'

const meta = {
  title: 'Primitives/Empty/Layouts',
  component: Empty,
} satisfies Meta<typeof Empty>

export default meta

type Story = StoryObj<typeof meta>

/** When a picture would add nothing to the text. */
export const WithoutMedia: Story = {
  render: (args) => <SampleEmpty {...args} media="none" />,
}

/** When there is nothing the person can do about it here. */
export const WithoutAction: Story = {
  render: (args) => <SampleEmpty {...args} action={false} />,
}
