import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Select,
  SelectButton,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import {
  renderSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
} from './select-fixtures.tsx'

const meta = {
  title: 'Primitives/Select',
  component: Select,
  tags: ['autodocs'],
  args: selectArgs,
  decorators: [SelectCanvas],
  render: renderSelect,
  subcomponents: {
    SelectButton,
    SelectGroup,
    SelectGroupLabel,
    SelectItem,
    SelectLabel,
    SelectPopup,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
  },
} satisfies Meta<SelectStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
