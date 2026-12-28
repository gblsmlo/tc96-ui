import type { Meta, StoryObj } from '@storybook/react-native'
import { SearchInput } from './search-input'
import { searchInputArgs } from './search-input-fixtures'

const meta = {
  title: 'Patterns/SearchInput',
  component: SearchInput,
  args: searchInputArgs,
} satisfies Meta<typeof SearchInput>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
