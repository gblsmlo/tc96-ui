import type { Meta, StoryObj } from '@storybook/react-native'
import { SearchInput } from './search-input'
import { searchInputArgs } from './search-input-fixtures'

const meta = {
  title: 'Patterns/SearchInput/Sizes',
  component: SearchInput,
  args: searchInputArgs,
} satisfies Meta<typeof SearchInput>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }
