import type { Meta, StoryObj } from '@storybook/react-native'
import { SearchInput } from './search-input'
import { searchInputArgs } from './search-input-fixtures'

const meta = {
  title: 'Patterns/SearchInput/Variants',
  component: SearchInput,
  args: searchInputArgs,
} satisfies Meta<typeof SearchInput>

export default meta

type Story = StoryObj<typeof meta>

/** For a field over another surface, whose color shows through. */
export const Outline: Story = { args: { variant: 'outline' } }
