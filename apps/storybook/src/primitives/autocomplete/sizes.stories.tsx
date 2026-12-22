import { Autocomplete } from '@tc96/primitives/autocomplete'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AutocompleteCanvas,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
} from './autocomplete-fixtures.tsx'

const meta = preview.type<{ args: ComposedAutocompleteProps }>().meta({
  title: 'Primitives/Autocomplete/Sizes',
  component: Autocomplete,
  tags: ['!autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
})

export const Small = meta.story({ args: { size: 'sm' } })

export const Large = meta.story({ args: { size: 'lg' } })
