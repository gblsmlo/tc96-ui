import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupActivity3 } from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-3'
import { fn } from 'storybook/test'
import {
  agendaAddItems,
  agendaEntries,
  agendaFilters,
  agendaLabels,
  agendaSortOptions,
} from '../../fixtures/agenda-entries.tsx'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    addItems: agendaAddItems,
    entries: agendaEntries,
    filter: shellFilter(agendaFilters, agendaSortOptions),
    labels: agendaLabels,
    onAdd: fn(),
    onEntryAction: fn(),
    onOpen: fn(),
    onToggle: fn(),
    onViewAll: fn(),
  },
  component: RecordGroupActivity3,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Activity/RecordGroupActivity3',
} satisfies Meta<typeof RecordGroupActivity3>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupActivity3',
}
