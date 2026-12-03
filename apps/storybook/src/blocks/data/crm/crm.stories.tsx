import type { Meta, StoryObj } from '@storybook/react-vite'
import { Crm } from '@tc96/ui/blocks/data/crm'
import { fn } from 'storybook/test'
import {
  boardLeads,
  companies,
  counts,
  leadCounts,
  leadSavedViews,
  leadTags,
  owners,
  people,
  savedViews,
  sectors,
  stages,
  stageValues,
  tags,
} from './fixtures/crm.ts'

const meta = {
  args: {
    context: 'contacts',
    counts,
    onBulkArchive: fn(),
    onBulkUnarchive: fn(),
    onCreate: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onPageChange: fn(),
    onSavedViewSelect: fn(),
    onSearchChange: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onVariantChange: fn(),
    page: 1,
    pageCount: 1,
    pageSize: 20,
    records: people,
    savedViews,
    tags,
    total: people.length,
    variant: 'people',
  },
  component: Crm,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/CRM',
} satisfies Meta<typeof Crm>

export default meta

type Story = StoryObj<typeof Crm>

export const Default: Story = {
  name: 'CRM',
}

export const Companies: Story = {
  args: {
    onBulkSectorChange: fn(),
    records: companies,
    sectors,
    total: companies.length,
    variant: 'companies',
  },
}

const leadsArgs = {
  context: 'leads',
  counts: leadCounts,
  leads: boardLeads,
  onCreate: fn(),
  onCreateInStage: fn(),
  onGroupByChange: fn(),
  onModeChange: fn(),
  onOpen: fn(),
  onOriginFilterChange: fn(),
  onOwnerFilterChange: fn(),
  onSavedViewCreate: fn(),
  onSavedViewSelect: fn(),
  onStageChange: fn(),
  onStageFilterChange: fn(),
  onTagFilterChange: fn(),
  owners,
  savedViews: leadSavedViews,
  stageValues,
  stages,
  tags: leadTags,
} as const

export const Leads: Story = {
  args: leadsArgs,
}

export const LeadsTable: Story = {
  args: { ...leadsArgs, mode: 'table' },
}
