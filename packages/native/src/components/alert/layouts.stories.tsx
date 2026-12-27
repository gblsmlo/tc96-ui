import type { Meta, StoryObj } from '@storybook/react-native'
import { Alert } from './alert'
import { SampleAlert } from './alert-fixtures'

const meta = {
  title: 'Primitives/Alert/Layouts',
  component: Alert,
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

/** When the title says all there is to know. */
export const TitleOnly: Story = {
  render: (args) => <SampleAlert {...args} description={false} />,
}

/** When the text already says the status. */
export const WithoutIcon: Story = {
  render: (args) => <SampleAlert {...args} icon={false} />,
}

/** When the person can solve it from the alert. */
export const WithActions: Story = {
  render: (args) => <SampleAlert {...args} action />,
}
