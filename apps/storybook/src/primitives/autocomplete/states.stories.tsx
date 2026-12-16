import type { Meta, StoryObj } from '@storybook/react-vite'
import { Autocomplete } from '@tc96/primitives/autocomplete'
import { fn } from 'storybook/test'
import {
  AutocompleteCanvas,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
  InvalidFieldAutocomplete,
} from './autocomplete-fixtures.tsx'

const meta = {
  title: 'Primitives/Autocomplete/States',
  component: Autocomplete,
  tags: ['!autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
} satisfies Meta<ComposedAutocompleteProps>

export default meta

type Story = StoryObj<typeof meta>

/** The list is showing; the user can type to narrow it or pick an option. */
export const Open: Story = { args: { defaultOpen: true } }

/** Nothing matches the text; the user can keep it or type something else. */
export const Empty: Story = {
  args: { defaultOpen: true, defaultValue: 'Kiwi' },
}

/** One option cannot be picked; the user can still choose any other. */
export const DisabledOption: Story = {
  args: { defaultOpen: true, disabledOption: 'Cherry' },
}

/** The input is off; the user cannot focus it, type or open the list. */
export const Disabled: Story = { args: { disabled: true } }

/** The text was rejected; the user reads the error and types again. */
export const Invalid: Story = {
  render: (args) => <InvalidFieldAutocomplete {...args} />,
}
