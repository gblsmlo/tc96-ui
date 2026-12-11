import type { Meta, StoryObj } from '@storybook/react-vite'
import { Crm, type CrmProps } from '@tc96/ui/blocks/data/crm'
import { expect, fn, userEvent, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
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
    catalogs: { tags },
    context: 'people',
    counts,
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    pageSize: 20,
    records: people,
    savedViews,
    search: '',
    total: people.length,
  },
  component: metaComponent<CrmProps>(Crm),
  parameters: {
    docs: {
      usage: `
import { Crm } from '@tc96/ui/blocks/data/crm'

export function LeadsScreen({ leads, stages, owners, tags, state, onStateChange, onAction }) {
  return (
    <Crm
      context="leads"
      onAction={onAction}
      onStateChange={onStateChange}
      owners={owners}
      records={leads}
      stages={stages}
      state={state}
      tags={tags}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => <Crm<undefined> {...args} />,
  title: 'Blocks/Data/CRM',
} satisfies Meta<CrmProps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'CRM',
}

export const Companies: Story = {
  args: {
    catalogs: { sectors, tags },
    context: 'companies',
    records: companies,
    total: companies.length,
  },
}

const leadsArgs = {
  context: 'leads',
  counts: leadCounts,
  owners,
  records: boardLeads,
  savedViews: leadSavedViews,
  stageValues,
  stages,
  tags: leadTags,
} as const

// The board's stage grouping would carry into the table; the consumer orders a grouped table by the grouping.
const leadsTable = { groupBy: null, layout: 'datatable' } as const

export const Leads: Story = {
  args: leadsArgs,
}

export const LeadsTable: Story = {
  args: { ...leadsArgs, defaultState: leadsTable },
}

const [firstContact] = people
const [firstLead] = boardLeads

export const SearchReportsTheEvent: Story = {
  play: async ({ args, canvasElement }) => {
    const search = within(canvasElement).getByRole('searchbox', {
      name: 'Buscar pessoas',
    })
    await userEvent.type(search, 'Ana{Enter}')
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'search',
      payload: 'Ana',
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const LeadsColumnCreatesInStage: Story = {
  args: leadsArgs,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      await canvas.findByRole('button', {
        name: `Novo lead em ${stages[1].label}`,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      event: 'createInStage',
      payload: stages[1].id,
      type: 'event',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const ContactsReloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: {
    defaultState: { layout: 'datatable', selectedIds: [firstContact.id] },
    pending: true,
  },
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
    defaultState: { ...leadsTable, selectedIds: [firstLead.id] },
    pending: true,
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

const pendingArgs = { pending: true, records: [], total: 0 }

export const ContactsMountOnceInTheTable: Story = {
  args: { defaultState: { layout: 'datatable' } },
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'table',
    recordText: firstContact.name,
  }),
}

export const ContactsMountOnceInTheList: Story = {
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'list',
    recordText: firstContact.name,
  }),
}

export const LeadsMountOnceInTheTable: Story = {
  args: { ...leadsArgs, defaultState: leadsTable },
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'table',
    recordText: firstLead.title,
  }),
}

export const LeadsMountOnceInTheKanban: Story = {
  args: leadsArgs,
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'kanban',
    recordText: firstLead.title,
  }),
}
