import { SelectButton } from '@tc96/primitives/select'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  SelectButtonCanvas,
  SelectButtonCombobox,
  type SelectButtonStoryArgs,
} from './select-button-fixtures.tsx'

const meta = preview.type<{ args: SelectButtonStoryArgs }>().meta({
  title: 'Primitives/SelectButton/States',
  component: SelectButton,
  tags: ['!autodocs'],
  decorators: [SelectButtonCanvas],
  args: { onClick: fn() },
  render: (args) => <SelectButtonCombobox {...args} />,
})

/** An option is chosen; the user can open the list and change it. */
export const Selected = meta.story({ args: { selected: 'astro' } })

/** The button is off; the user cannot focus it or open the list. */
export const Disabled = meta.story({ args: { disabled: true } })
