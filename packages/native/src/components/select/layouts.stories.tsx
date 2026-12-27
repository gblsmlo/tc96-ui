import type { Meta, StoryObj } from '@storybook/react-native'
import { Select } from './select'
import { ThemeField } from './select-fixtures'

const meta = {
  title: 'Primitives/Select/Layouts',
  component: Select,
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

/** When there are more options than the screen holds: the list scrolls. */
export const LongList: Story = {
  render: (args) => <ThemeField {...args} longList />,
}
