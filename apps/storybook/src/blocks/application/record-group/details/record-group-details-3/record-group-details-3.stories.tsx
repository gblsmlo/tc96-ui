import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDetails3 } from '@tc96/ui/blocks/application/record-group/details/record-group-details-3'
import { registerLabels, registerValues } from '../../fixtures/register.ts'
import { shellDecorators } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    ...registerValues,
    labels: registerLabels,
  },
  component: RecordGroupDetails3,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Details/RecordGroupDetails3',
} satisfies Meta<typeof RecordGroupDetails3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupDetails3',
}
