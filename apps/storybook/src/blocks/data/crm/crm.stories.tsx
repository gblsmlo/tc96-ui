import type { Meta, StoryObj } from '@storybook/react-vite'
import { Crm1 as Crm1Block, type Crm1Props } from '@tc96/blocks/data/crm/crm-1'
import { Crm2 as Crm2Block, type Crm2Props } from '@tc96/blocks/data/crm/crm-2'
import { Crm3 as Crm3Block, type Crm3Props } from '@tc96/blocks/data/crm/crm-3'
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
import { crm1DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/crm/crm-1/crm-1-definition.ts'
import { crm2DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/crm/crm-2/crm-2-definition.ts'
import { crm3DefinitionPtBr } from '../../../vocabulary/pt-br/blocks/data/crm/crm-3/crm-3-definition.ts'

const meta = {
  args: {
    catalogs: { tags },
    counts,
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    pageSize: 20,
    records: people,
    savedViews,
    search: '',
    total: people.length,
  },
  component: metaComponent<Crm1Props>(Crm1Block),
  parameters: {
    docs: {
      usage: `
import { Crm3 } from '@tc96/blocks/data/crm/crm-3'

export function LeadsScreen({ leads, stages, owners, tags, state, onStateChange, onAction }) {
  return (
    <Crm3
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
  subcomponents: {
    Crm2: metaComponent<Crm2Props>(Crm2Block),
    Crm3: metaComponent<Crm3Props>(Crm3Block),
  },
  title: 'Blocks/Data/CRM',
} satisfies Meta<Crm1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Crm1: Story = {
  name: 'Crm1',
  render: (args) => (
    <Crm1Block definition={crm1DefinitionPtBr} locale="pt-BR" {...args} />
  ),
}

export const Crm2: StoryObj<Crm2Props> = {
  args: {
    catalogs: { sectors, tags },
    records: companies,
    total: companies.length,
  },
  name: 'Crm2',
  render: (args) => (
    <Crm2Block definition={crm2DefinitionPtBr} locale="pt-BR" {...args} />
  ),
}

type LeadsStory = StoryObj<Crm3Props>

const leads = {
  args: {
    counts: leadCounts,
    owners,
    records: boardLeads,
    savedViews: leadSavedViews,
    stageValues,
    stages,
    tags: leadTags,
  },
  render: (args) => (
    <Crm3Block definition={crm3DefinitionPtBr} locale="pt-BR" {...args} />
  ),
} satisfies LeadsStory

// The board's stage grouping would carry into the table; the consumer orders a grouped table by the grouping.
const leadsTable = { groupBy: null, layout: 'datatable' } as const

export const Crm3: LeadsStory = { ...leads, name: 'Crm3' }

export const LeadsTable: LeadsStory = {
  ...leads,
  args: { ...leads.args, defaultState: leadsTable },
  tags: ['!dev', '!autodocs'],
}

const [firstContact] = people
const [firstLead] = boardLeads

export const SearchReportsTheEvent: Story = {
  args: { definition: crm1DefinitionPtBr },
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

export const LeadsColumnCreatesInStage: LeadsStory = {
  ...leads,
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
    definition: crm1DefinitionPtBr,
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

export const LeadsReloading: LeadsStory = {
  ...leads,
  parameters: { a11y: reloadingA11y },
  args: {
    ...leads.args,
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
  args: {
    definition: crm1DefinitionPtBr,
    defaultState: { layout: 'datatable' },
  },
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'table',
    recordText: firstContact.name,
  }),
  tags: ['!dev', '!autodocs'],
}

export const ContactsMountOnceInTheList: Story = {
  args: { definition: crm1DefinitionPtBr },
  ...mountsOnce(pendingArgs, {
    footer: true,
    mode: 'list',
    recordText: firstContact.name,
  }),
  tags: ['!dev', '!autodocs'],
}

export const LeadsMountOnceInTheTable: LeadsStory = {
  ...leads,
  args: {
    ...leads.args,
    definition: crm3DefinitionPtBr,
    defaultState: leadsTable,
  },
  ...mountsOnce(pendingArgs, {
    block: Crm3Block,
    footer: false,
    mode: 'table',
    recordText: firstLead.title,
  }),
  tags: ['!dev', '!autodocs'],
}

export const LeadsMountOnceInTheKanban: LeadsStory = {
  ...leads,
  args: { ...leads.args, definition: crm3DefinitionPtBr },
  ...mountsOnce(pendingArgs, {
    block: Crm3Block,
    footer: false,
    mode: 'kanban',
    recordText: firstLead.title,
  }),
  tags: ['!dev', '!autodocs'],
}
