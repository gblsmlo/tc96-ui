import type { Meta, StoryObj } from '@storybook/react-native'
import { Alert } from './alert'
import { SampleAlert } from './alert-fixtures'

const meta = {
  title: 'Primitives/Alert',
  component: Alert,
  render: (args) => <SampleAlert {...args} />,
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
