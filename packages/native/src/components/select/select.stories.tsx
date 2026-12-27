import type { Meta, StoryObj } from '@storybook/react-native'
import { Select } from './select'
import { ThemeField } from './select-fixtures'

const meta = {
  title: 'Primitives/Select',
  component: Select,
  render: (args) => <ThemeField {...args} />,
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
