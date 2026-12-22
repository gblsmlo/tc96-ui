import { Autocomplete } from '@tc96/primitives/autocomplete'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AutocompleteCanvas,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
  InvalidFieldAutocomplete,
} from './autocomplete-fixtures.tsx'

const meta = preview.type<{ args: ComposedAutocompleteProps }>().meta({
  title: 'Primitives/Autocomplete/States',
  component: Autocomplete,
  tags: ['!autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
})

/** The list is showing; the user can type to narrow it or pick an option. */
export const Open = meta.story({ args: { defaultOpen: true } })

/** Nothing matches the text; the user can keep it or type something else. */
export const Empty = meta.story({
  args: { defaultOpen: true, defaultValue: 'Kiwi' },
})

/** One option cannot be picked; the user can still choose any other. */
export const DisabledOption = meta.story({
  args: { defaultOpen: true, disabledOption: 'Cherry' },
})

/** The input is off; the user cannot focus it, type or open the list. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The text was rejected; the user reads the error and types again. */
export const Invalid = meta.story({
  render: (args) => <InvalidFieldAutocomplete {...args} />,
})
