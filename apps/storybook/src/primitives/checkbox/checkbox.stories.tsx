import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/primitives/checkbox'
import { fn } from 'storybook/test'
import {
  type CheckboxStoryArgs,
  checkboxArgs,
  LabeledCheckbox,
} from './checkbox-fixtures.tsx'

const meta = {
  title: 'Primitives/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { ...checkboxArgs, onCheckedChange: fn() },
  argTypes: { render: { control: false } },
  render: (args) => <LabeledCheckbox {...args} />,
} satisfies Meta<CheckboxStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
