import type { Meta, StoryObj } from '@storybook/react-native'
import { Select } from './select'
import { ThemeField } from './select-fixtures'

const meta = {
  title: 'Primitives/Select/Sizes',
  component: Select,
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = {
  render: (args) => <ThemeField {...args} trigger={{ size: 'sm' }} />,
}

export const Large: Story = {
  render: (args) => <ThemeField {...args} trigger={{ size: 'lg' }} />,
}
