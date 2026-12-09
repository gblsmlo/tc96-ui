import type { Meta, StoryObj } from '@storybook/react-vite'
import { Crm } from '@tc96/ui/blocks/data/crm'
import { fn } from 'storybook/test'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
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

const [firstContact] = people
const [firstLead] = boardLeads

export const ContactsReloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { mode: 'table', pending: true, selectedIds: [firstContact.id] },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstContact.name,
      'Carregando pessoas',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações das pessoas selecionadas',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const LeadsReloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    ...leadsArgs,
    mode: 'table',
    pending: true,
    selectedIds: [firstLead.id],
  },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstLead.title,
      'Carregando leads',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos leads selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const ContactsMountOnceInTheTable: Story = {
  args: { mode: 'table' },
  ...mountsOnce(
    { pending: true, records: [], total: 0 },
    {
      footer: true,
      mode: 'table',
      recordText: firstContact.name,
    },
  ),
}

export const ContactsMountOnceInTheList: Story = {
  args: { mode: 'list' },
  ...mountsOnce(
    { pending: true, records: [], total: 0 },
    {
      footer: true,
      mode: 'list',
      recordText: firstContact.name,
    },
  ),
}

export const LeadsMountOnceInTheTable: Story = {
  args: { ...leadsArgs, mode: 'table' },
  ...mountsOnce(
    { pending: true, leads: [], total: 0 },
    {
      footer: false,
      mode: 'table',
      recordText: firstLead.title,
    },
  ),
}

export const LeadsMountOnceInTheKanban: Story = {
  args: { ...leadsArgs, mode: 'kanban' },
  ...mountsOnce(
    { pending: true, leads: [], total: 0 },
    {
      footer: false,
      mode: 'kanban',
      recordText: firstLead.title,
    },
  ),
}
