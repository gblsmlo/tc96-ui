import { Autocomplete } from '@tc96/primitives/autocomplete'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  AutocompleteCanvas,
  autocompleteArgs,
  ComposedAutocomplete,
  type ComposedAutocompleteProps,
  FieldAutocomplete,
  GroupedAutocomplete,
  LimitedAutocomplete,
} from './autocomplete-fixtures.tsx'

const meta = preview.type<{ args: ComposedAutocompleteProps }>().meta({
  title: 'Primitives/Autocomplete/Layouts',
  component: Autocomplete,
  tags: ['!autodocs'],
  decorators: [AutocompleteCanvas],
  args: { ...autocompleteArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedAutocomplete {...args} />,
})

/** When the options fall into named sets the user scans by heading. */
export const GroupedOptions = meta.story({
  args: { defaultOpen: true },
  render: (args) => <GroupedAutocomplete {...args} />,
})

/** When the list is cut short and the user needs to know how many are left. */
export const StatusUnderTheList = meta.story({
  args: { defaultOpen: true },
  render: (args) => <LimitedAutocomplete {...args} />,
})

/** When the input sits in a form with a visible label and a hint. */
export const InField = meta.story({
  render: (args) => <FieldAutocomplete {...args} />,
})

/** When an icon tells the user the input searches. */
export const IconAtStart = meta.story({ args: { startAddon: true } })

/** When the user should be able to open every option without typing. */
export const TriggerAtEnd = meta.story({ args: { showTrigger: true } })

/** When the user often replaces the whole text at once. */
export const ClearAtEnd = meta.story({
  args: { defaultValue: 'Mango', showClear: true },
})

/** When the input sits at the bottom of the screen. */
export const PopupOnTop = meta.story({
  args: { defaultOpen: true, side: 'top' },
})

/** When the content under the input must stay readable and there is room after it. */
export const PopupOnRight = meta.story({
  args: { defaultOpen: true, side: 'right' },
})

/** When the content under the input must stay readable and there is room before it. */
export const PopupOnLeft = meta.story({
  args: { defaultOpen: true, side: 'left' },
})

/** When the list should be centered on the input. */
export const PopupAlignedToCenter = meta.story({
  args: { align: 'center', defaultOpen: true },
})

/** When the input sits against the end edge of its container. */
export const PopupAlignedToEnd = meta.story({
  args: { align: 'end', defaultOpen: true },
})
