import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Crm1 as Crm1Block,
  type Crm1Props,
  type CrmContactsRecord,
} from '@tc96/blocks/data/crm/crm-1'
import { Crm2 as Crm2Block, type Crm2Props } from '@tc96/blocks/data/crm/crm-2'
import { Crm3 as Crm3Block, type Crm3Props } from '@tc96/blocks/data/crm/crm-3'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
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
  savedViews,
  sectors,
  stages,
  stageValues,
  tags,
} from './fixtures/crm.ts'
import {
  contactCountsOf,
  contactOwners,
  contactStages,
  contactTags,
  contacts,
} from './fixtures/crm-1-contacts.ts'
import {
  companiesResource,
  contactsResource,
  type CrmPage,
  crmHandlers,
  leadsResource,
} from './fixtures/crm-api.ts'
import { CrmScreen } from './fixtures/crm-screen.tsx'
import { crm1DefinitionPtBr } from './fixtures/crm-1-definition-texts.ts'
import { crm2DefinitionPtBr } from './fixtures/crm-2-definition-texts.ts'
import { crm3DefinitionPtBr } from './fixtures/crm-3-definition-texts.ts'

const meta = {
  args: {
    counts: contactCountsOf(contacts),
    locale: 'pt-BR',
    onAction: fn(),
    onStateChange: fn(),
    pageCount: 1,
    records: contacts,
    savedViews,
    owners: contactOwners,
    stages: contactStages,
    tags: contactTags,
    total: contacts.length,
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
  beforeEach: ({ msw }) => {
    msw.use(...crmHandlers(contactsResource))
  },
  name: 'Crm1',
  render: (args) => (
    <CrmScreen
      {...args}
      block={Crm1Block}
      definition={crm1DefinitionPtBr}
      resource={contactsResource}
    />
  ),
  tags: ['msw'],
}

const companiesArgs = {
  catalogs: { sectors, tags },
  counts,
  records: companies,
  search: '',
  total: companies.length,
} satisfies Partial<Crm2Props>

export const Crm2: StoryObj<Crm2Props> = {
  args: companiesArgs,
  beforeEach: ({ msw }) => {
    msw.use(...crmHandlers(companiesResource))
  },
  name: 'Crm2',
  render: (args) => (
    <CrmScreen
      {...args}
      block={Crm2Block}
      definition={crm2DefinitionPtBr}
      resource={companiesResource}
      searchable
    />
  ),
  tags: ['msw'],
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

export const Crm3: LeadsStory = {
  args: leads.args,
  beforeEach: ({ msw }) => {
    msw.use(...crmHandlers(leadsResource))
  },
  name: 'Crm3',
  render: (args) => (
    <CrmScreen
      {...args}
      block={Crm3Block}
      definition={crm3DefinitionPtBr}
      resource={leadsResource}
    />
  ),
  tags: ['msw'],
}

export const LeadsTable: LeadsStory = {
  ...leads,
  args: { ...leads.args, defaultState: leadsTable },
  tags: ['!dev', '!autodocs'],
}

const [firstContact] = contacts
const [firstLead] = boardLeads

export const SearchReportsTheEvent: StoryObj<Crm2Props> = {
  args: companiesArgs,
  render: (args) => <Crm2Block definition={crm2DefinitionPtBr} {...args} />,
  play: async ({ args, canvasElement }) => {
    const search = within(canvasElement).getByRole('searchbox', {
      name: 'Buscar empresas',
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

export const ContactsRowChangesTheStage: Story = {
  args: { definition: crm1DefinitionPtBr, records: [firstContact] },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole('combobox', {
        name: 'Etapa: Cliente',
      }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: 'Em negociação' }),
    )
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith({
      field: 'stageId',
      id: firstContact.id,
      type: 'edit',
      value: 'negociacao',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const ContactsCardOffersWhatBelongsToIt: Story = {
  args: {
    defaultState: { groupBy: 'stage', layout: 'kanban' },
    definition: crm1DefinitionPtBr,
    records: [firstContact],
  },
  play: async ({ args, canvasElement }) => {
    const { id, name, relatedCounts } = firstContact
    const canvas = within(canvasElement)
    const choose = async (menu: string, item: string) => {
      await userEvent.click(await canvas.findByRole('button', { name: menu }))
      await userEvent.click(await screen.findByRole('menuitem', { name: item }))
      await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    }
    await choose(`Tarefas de ${name}: ${relatedCounts.task}`, 'Criar tarefa')
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'createRelated',
      payload: { id, kind: 'task' },
      type: 'event',
    })
    await choose(
      `Documentos de ${name}: ${relatedCounts.document}`,
      'Ver todos os documentos',
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'viewRelated',
      payload: { id, kind: 'document' },
      type: 'event',
    })
    await expect(args.onAction).toHaveBeenCalledTimes(2)
  },
  tags: ['!dev', '!autodocs'],
}

export const ContactsKeepAChangeOnTheServer: Story = {
  ...Crm1,
  name: undefined,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const rowOf = async () =>
      within(
        (await canvas.findByText(firstContact.name)).closest(
          'tr',
        ) as HTMLElement,
      )
    await userEvent.click(
      (await rowOf()).getByRole('combobox', { name: 'Etapa: Cliente' }),
    )
    await userEvent.click(await screen.findByRole('option', { name: 'Lead' }))
    await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    const leadsOnTheServer = new URLSearchParams({
      query: JSON.stringify({
        filters: { stage: 'lead' },
        page: 1,
        pageSize: null,
        search: '',
        sort: null,
        view: null,
      }),
    })
    await waitFor(async () => {
      const saved = await fetch(`${contactsResource.path}?${leadsOnTheServer}`)
      const { records } = (await saved.json()) as CrmPage<CrmContactsRecord>
      expect(records.map((record) => record.id)).toContain(firstContact.id)
    })
    await expect(
      (await rowOf()).getByRole('combobox', { name: 'Etapa: Lead' }),
    ).toBeVisible()
  },
  tags: ['msw', '!dev', '!autodocs'],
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
      'Carregando contatos',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações dos contatos selecionados',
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

export const ContactsMountOnceInTheKanban: Story = {
  args: {
    definition: crm1DefinitionPtBr,
    defaultState: { groupBy: 'stage', layout: 'kanban' },
  },
  ...mountsOnce(pendingArgs, {
    footer: false,
    mode: 'kanban',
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
