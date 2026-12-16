import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from '@tc96/primitives/select'
import {
  renderSelect,
  SelectCanvas,
  type SelectStoryArgs,
  selectArgs,
} from './select-fixtures.tsx'

const meta = {
  title: 'Primitives/Select/Sizes',
  component: Select,
  tags: ['!autodocs'],
  args: selectArgs,
  decorators: [SelectCanvas],
  render: renderSelect,
} satisfies Meta<SelectStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }
