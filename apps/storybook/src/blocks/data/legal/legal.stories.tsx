import type { Meta, StoryObj } from '@storybook/react-vite'
import { Legal } from '@tc96/ui/blocks/data/legal'
import { fn } from 'storybook/test'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  clients,
  contracts,
  deadlineCounts,
  deadlines,
  fees,
  firmClients,
  matterCounts,
  matters,
  monitoringCounts,
  monitorings,
  owners,
  phases,
  publications,
  tags,
} from './fixtures/legal.ts'

const meta = {
  args: {
    clients,
    context: 'matters',
    counts: matterCounts,
    onCreate: fn(),
    onModeChange: fn(),
    onOpen: fn(),
    onOwnerChange: fn(),
    onPageChange: fn(),
    onSavePreference: fn(),
    onSelectedIdsChange: fn(),
    onSortChange: fn(),
    onStageChange: fn(),
    onViewChange: fn(),
    owners,
    page: 1,
    pageCount: 1,
    pageSize: 25,
    phases,
    records: matters,
    tags,
    total: matters.length,
  },
  component: Legal,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Legal',
} satisfies Meta<typeof Legal>

export default meta

type Story = StoryObj<typeof meta>
type ContextStory = StoryObj<typeof Legal>

export const Default: Story = {
  name: 'Legal',
}

export const Deadlines: ContextStory = {
  args: {
    context: 'deadlines',
    counts: deadlineCounts,
    records: deadlines,
    total: deadlines.length,
  },
}

export const Publications: ContextStory = {
  args: {
    context: 'publications',
    records: publications,
    total: publications.length,
  },
}

export const Monitoring: ContextStory = {
  args: {
    context: 'monitoring',
    counts: monitoringCounts,
    records: monitorings,
    total: monitorings.length,
  },
}

export const Contracts: ContextStory = {
  args: {
    context: 'contracts',
    records: contracts,
    total: contracts.length,
  },
}

export const Fees: ContextStory = {
  args: {
    context: 'fees',
    records: fees,
    total: fees.length,
  },
}

export const Clients: ContextStory = {
  args: {
    context: 'clients',
    records: firmClients,
    total: firmClients.length,
  },
}

const [firstMatter] = matters

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    onBulkArchive: fn(),
    onBulkOwnerChange: fn(),
    pending: true,
    selectedIds: [firstMatter.id],
  },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstMatter.title,
      'Carregando processos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos processos selecionados',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const MountsOnceInTheTable: Story = {
  args: { mode: 'table' },
  ...mountsOnce(
    { pending: true, records: [], total: 0 },
    {
      footer: true,
      mode: 'table',
      recordText: firstMatter.title,
    },
  ),
}

export const MountsOnceInTheKanban: Story = {
  args: { mode: 'kanban' },
  ...mountsOnce(
    { pending: true, records: [], total: 0 },
    {
      footer: false,
      mode: 'kanban',
      recordText: firstMatter.title,
    },
  ),
}
