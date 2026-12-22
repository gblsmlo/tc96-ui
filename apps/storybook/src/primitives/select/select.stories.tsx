import {
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Select,
} from '@tc96/primitives/select'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
} from './select-fixtures.tsx'

const meta = preview.type<{ args: SelectStoryArgs }>().meta({
  title: 'Primitives/Select',
  component: Select,
  subcomponents: {
    SelectGroup,
    SelectGroupLabel,
    SelectItem,
    SelectLabel,
    SelectPopup,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
  },
  tags: ['autodocs'],
  decorators: [SelectCanvas],
  args: { ...selectArgs, onOpenChange: fn(), onValueChange: fn() },
  render: (args) => <ComposedSelect {...args} />,
})

export const Default = meta.story()
