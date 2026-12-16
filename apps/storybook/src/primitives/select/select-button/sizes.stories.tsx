import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectButton } from '@tc96/primitives/select'
import {
  SelectButtonCombobox,
  type SelectButtonStoryArgs,
  SelectCanvas,
} from '../select-fixtures.tsx'

const meta = {
  title: 'Primitives/Select/SelectButton/Sizes',
  component: SelectButton,
  tags: ['!autodocs'],
  decorators: [SelectCanvas],
  render: (args) => <SelectButtonCombobox {...args} />,
} satisfies Meta<SelectButtonStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }
