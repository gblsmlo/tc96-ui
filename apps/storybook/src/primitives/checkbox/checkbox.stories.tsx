import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checkbox } from '@tc96/primitives/checkbox'
import { checkboxArgs, renderLabelledCheckbox } from './checkbox-fixtures.tsx'

const meta = {
  args: checkboxArgs,
  component: Checkbox,
  render: renderLabelledCheckbox,
  title: 'Primitives/Checkbox',
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
