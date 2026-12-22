import { SelectButton } from '@tc96/primitives/select'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  SelectButtonCanvas,
  SelectButtonCombobox,
  type SelectButtonStoryArgs,
} from './select-button-fixtures.tsx'

const meta = preview.type<{ args: SelectButtonStoryArgs }>().meta({
  title: 'Primitives/SelectButton',
  component: SelectButton,
  tags: ['autodocs'],
  decorators: [SelectButtonCanvas],
  args: { onClick: fn() },
  render: (args) => <SelectButtonCombobox {...args} />,
})

export const Default = meta.story()
