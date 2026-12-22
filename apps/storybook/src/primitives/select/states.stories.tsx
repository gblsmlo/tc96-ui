import { Select } from '@tc96/primitives/select'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSelect,
  InvalidFieldSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
} from './select-fixtures.tsx'

const meta = preview.type<{ args: SelectStoryArgs }>().meta({
  title: 'Primitives/Select/States',
  component: Select,
  tags: ['!autodocs'],
  decorators: [SelectCanvas],
  args: { ...selectArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedSelect {...args} />,
})

/** The list is showing; the user can pick an option or close it. */
export const Open = meta.story({ args: { defaultOpen: true } })

/** An option is chosen; the user can open the list and change it. */
export const Selected = meta.story({ args: { defaultValue: 'vite' } })

/** Several options are chosen; the user can add more or take some back. */
export const SeveralSelected = meta.story({
  args: { defaultValue: ['next', 'vite'], multiple: true },
})

/** One option cannot be picked; the user can still choose any other. */
export const DisabledOption = meta.story({
  args: { defaultOpen: true, disabledOption: 'Astro' },
})

/** The select is off; the user cannot focus it or open the list. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The choice was rejected; the user reads the error and picks again. */
export const Invalid = meta.story({
  render: (args) => <InvalidFieldSelect {...args} />,
})
