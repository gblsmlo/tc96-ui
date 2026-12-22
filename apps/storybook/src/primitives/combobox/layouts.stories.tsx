import { Combobox } from '@tc96/primitives/combobox'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ChipsCombobox,
  ComboboxCanvas,
  type ComboboxStoryArgs,
  ComposedCombobox,
  FieldCombobox,
  GroupedCombobox,
  SearchInPopupCombobox,
  appleAndMango,
  comboboxArgs,
  mango,
} from './combobox-fixtures.tsx'

const meta = preview.type<{ args: ComboboxStoryArgs }>().meta({
  title: 'Primitives/Combobox/Layouts',
  component: Combobox,
  tags: ['!autodocs'],
  decorators: [ComboboxCanvas],
  args: { ...comboboxArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedCombobox {...args} />,
})

/** When the user picks several values and needs to see and remove each one. */
export const ChipsInInput = meta.story({
  args: { defaultValue: appleAndMango },
  render: (args) => <ChipsCombobox {...args} />,
})

/** When the options fall into named sets the user scans by heading. */
export const GroupedOptions = meta.story({
  args: { defaultOpen: true },
  render: (args) => <GroupedCombobox {...args} />,
})

/** When the field should look like a button and search only once open. */
export const SearchInPopup = meta.story({
  args: { defaultOpen: true },
  render: (args) => <SearchInPopupCombobox {...args} />,
})

/** When the input sits in a form with a visible label and a hint. */
export const InField = meta.story({
  render: (args) => <FieldCombobox {...args} />,
})

/** When an icon tells the user the input searches. */
export const IconAtStart = meta.story({ args: { startAddon: true } })

/** When the user often removes the choice altogether. */
export const ClearAtEnd = meta.story({
  args: { defaultValue: mango, showClear: true },
})

/** When typing is the only way in and a button would add noise. */
export const WithoutTrigger = meta.story({ args: { showTrigger: false } })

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
