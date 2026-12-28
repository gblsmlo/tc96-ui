import type { Meta, StoryObj } from '@storybook/react-native'
import { SearchInput } from './search-input'
import { searchInputArgs } from './search-input-fixtures'

const meta = {
  title: 'Patterns/SearchInput/States',
  component: SearchInput,
  args: searchInputArgs,
} satisfies Meta<typeof SearchInput>

export default meta

type Story = StoryObj<typeof meta>

/** The person typed a word. */
export const Filled: Story = { args: { defaultValue: 'chorus' } }

/** There is nothing to search yet. */
export const Disabled: Story = { args: { disabled: true } }
