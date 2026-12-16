import type { Meta, StoryObj } from '@storybook/react-vite'
import { Autocomplete } from '@tc96/primitives/autocomplete'
import { fn } from 'storybook/test'
import {
  AutocompleteCanvas,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
  FieldAutocomplete,
  GroupedAutocomplete,
  LimitedAutocomplete,
} from './autocomplete-fixtures.tsx'

const meta = {
  title: 'Primitives/Autocomplete/Layouts',
  component: Autocomplete,
  tags: ['!autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
} satisfies Meta<ComposedAutocompleteProps>

export default meta

type Story = StoryObj<typeof meta>

/** When the options fall into named sets the user scans by heading. */
export const GroupedOptions: Story = {
  args: { defaultOpen: true },
  render: (args) => <GroupedAutocomplete {...args} />,
}

/** When the list is cut short and the user needs to know how many are left. */
export const StatusUnderTheList: Story = {
  args: { defaultOpen: true },
  render: (args) => <LimitedAutocomplete {...args} />,
}

/** When the input sits in a form with a visible label and a hint. */
export const InField: Story = {
  render: (args) => <FieldAutocomplete {...args} />,
}

/** When an icon tells the user the input searches. */
export const IconAtStart: Story = { args: { startAddon: true } }

/** When the user should be able to open every option without typing. */
export const TriggerAtEnd: Story = { args: { showTrigger: true } }

/** When the user often replaces the whole text at once. */
export const ClearAtEnd: Story = {
  args: { defaultValue: 'Mango', showClear: true },
}
