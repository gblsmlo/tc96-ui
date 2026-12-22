import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxRow,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
} from '@tc96/primitives/combobox'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComboboxCanvas,
  type ComboboxStoryArgs,
  ComposedCombobox,
  comboboxArgs,
} from './combobox-fixtures.tsx'

const meta = preview.type<{ args: ComboboxStoryArgs }>().meta({
  title: 'Primitives/Combobox',
  component: Combobox,
  subcomponents: {
    ComboboxChip,
    ComboboxChips,
    ComboboxChipsInput,
    ComboboxClear,
    ComboboxCollection,
    ComboboxEmpty,
    ComboboxGroup,
    ComboboxGroupLabel,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
    ComboboxPopup,
    ComboboxRow,
    ComboboxSeparator,
    ComboboxStatus,
    ComboboxTrigger,
    ComboboxValue,
  },
  tags: ['autodocs'],
  decorators: [ComboboxCanvas],
  args: { ...comboboxArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedCombobox {...args} />,
})

export const Default = meta.story()
