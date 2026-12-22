import { Combobox } from '@tc96/primitives/combobox'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComboboxCanvas,
  type ComboboxStoryArgs,
  ComposedCombobox,
  InvalidFieldCombobox,
  comboboxArgs,
  mango,
} from './combobox-fixtures.tsx'

const meta = preview.type<{ args: ComboboxStoryArgs }>().meta({
  title: 'Primitives/Combobox/States',
  component: Combobox,
  tags: ['!autodocs'],
  decorators: [ComboboxCanvas],
  args: { ...comboboxArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedCombobox {...args} />,
})

/** The list is showing; the user can type to narrow it or pick an option. */
export const Open = meta.story({ args: { defaultOpen: true } })

/** An option is chosen; the user can type over it or open the list. */
export const Selected = meta.story({ args: { defaultValue: mango } })

/** Nothing matches the text; the user can change the search. */
export const Empty = meta.story({
  args: { defaultInputValue: 'Kiwi', defaultOpen: true },
})

/** One option cannot be picked; the user can still choose any other. */
export const DisabledOption = meta.story({
  args: { defaultOpen: true, disabledOption: 'Cherry' },
})

/** The input is off; the user cannot focus it, type or open the list. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The choice was rejected; the user reads the error and picks again. */
export const Invalid = meta.story({
  render: (args) => <InvalidFieldCombobox {...args} />,
})
