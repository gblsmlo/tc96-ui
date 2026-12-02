import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDetails2 } from '@tc96/ui/blocks/application/record-group/details/record-group-details-2'
import { fn } from 'storybook/test'
import { agendaLabels, taskSchedule } from '../../fixtures/agenda.ts'
import { shellDecorators } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    labels: agendaLabels,
    locale: 'pt-BR',
    onValueChange: fn(),
    today: new Date(2026, 10, 20),
    value: taskSchedule,
  },
  component: RecordGroupDetails2,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Details/RecordGroupDetails2',
} satisfies Meta<typeof RecordGroupDetails2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupDetails2',
}
