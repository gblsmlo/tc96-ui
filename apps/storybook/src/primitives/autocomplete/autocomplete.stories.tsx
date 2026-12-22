import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteStatus,
  AutocompleteTrigger,
} from '@tc96/primitives/autocomplete'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AutocompleteCanvas,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
} from './autocomplete-fixtures.tsx'

const meta = preview.type<{ args: ComposedAutocompleteProps }>().meta({
  title: 'Primitives/Autocomplete',
  component: Autocomplete,
  subcomponents: {
    AutocompleteClear,
    AutocompleteEmpty,
    AutocompleteGroup,
    AutocompleteGroupLabel,
    AutocompleteInput,
    AutocompleteItem,
    AutocompleteList,
    AutocompletePopup,
    AutocompleteStatus,
    AutocompleteTrigger,
  },
  tags: ['autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
})

export const Default = meta.story()
