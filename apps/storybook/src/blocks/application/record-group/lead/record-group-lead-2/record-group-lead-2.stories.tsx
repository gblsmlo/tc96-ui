import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupLead2 } from '@tc96/ui/blocks/application/record-group/lead/record-group-lead-2'
import { fn } from 'storybook/test'
import {
  leadFilters,
  leadLabels,
  leadSortOptions,
  leads,
} from '../../fixtures/leads.tsx'
import { shellDecorators, shellFilter } from '../../fixtures/shell.tsx'

const meta = {
  args: {
    filter: shellFilter(leadFilters, leadSortOptions),
    labels: leadLabels,
    leads,
    onAdd: fn(),
    onViewAll: fn(),
  },
  component: RecordGroupLead2,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  title: 'Blocks/Application/Record Group/Lead/RecordGroupLead2',
} satisfies Meta<typeof RecordGroupLead2>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'RecordGroupLead2',
}
