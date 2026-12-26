import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import {
  Crm1 as Crm1Block,
  type Crm1Props,
  type CrmContactsRecord,
} from '@tc96/blocks/data/crm/crm-1'
import { Crm2 as Crm2Block, type Crm2Props } from '@tc96/blocks/data/crm/crm-2'
import { http, HttpResponse } from 'msw'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { mountsOnce } from '../../../test-utils/mounts-once.tsx'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  expectSkeletonWhilePending,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import {
  boardLeads,
  leadCounts,
  leadSavedViews,
  leadTags,
  savedViews,
  stages,
  stageValues,
} from './fixtures/crm.ts'
import {
  contactCountsOf,
  contactOwners,
  contactStages,
  contactTags,
  contacts,
} from './fixtures/crm-1-contacts.ts'
import { contactsResource, leadsResource } from './fixtures/crm-api.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import type { CollectionPage } from '../shared/collection-resource.ts'
import { Reloadable } from '../shared/reloadable.tsx'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'
import { freshStory, storedStory } from '../shared/stored-story.ts'
import { collectionPath } from '../shared/collection-api.ts'
import { collectionDraftKey } from '../shared/collection-storage.ts'
import { crm1DefinitionPtBr } from './fixtures/crm-1-definition-texts.ts'
import { crm2DefinitionPtBr } from './fixtures/crm-2-definition-texts.ts'

const inViewport: Decorator = (Story) => (
  <div className="h-[calc(100dvh-2rem)]">
    <Story />
  </div>
)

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
import { Crm2 } from '@tc96/blocks/data/crm/crm-2'

export function LeadsScreen({ leads, stages, owners, tags, state, onStateChange, onAction }) {
  return (
    <Crm2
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
  },
  title: 'Blocks/Data/CRM',
} satisfies Meta<Crm1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Crm1: Story = {
  ...storedStory(contactsResource),
  decorators: [inViewport],
  name: 'Crm1',
  render: (args) => (
    <CollectionScreen {...args} block={Crm1Block} resource={contactsResource} />
  ),
}

type LeadsStory = StoryObj<Crm2Props>

const leads = {
  args: {
    counts: leadCounts,
    owners: contactOwners,
    records: boardLeads,
    savedViews: leadSavedViews,
    stageValues,
    stages,
    tags: leadTags,
  },
  render: (args) => (
    <Crm2Block definition={crm2DefinitionPtBr} locale="pt-BR" {...args} />
  ),
} satisfies LeadsStory

const leadsList = { groupBy: null, layout: 'list' } as const

export const Crm2: LeadsStory = {
  args: leads.args,
  ...storedStory(leadsResource),
  decorators: [inViewport],
  name: 'Crm2',
  render: (args) => (
    <CollectionScreen {...args} block={Crm2Block} resource={leadsResource} />
  ),
}

export const LeadsList: LeadsStory = {
  ...leads,
  args: { ...leads.args, defaultState: leadsList },
  tags: ['!dev', '!autodocs'],
}

const [firstContact] = contacts
const [firstLead] = boardLeads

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

const contactsDraft = collectionDraftKey(crm1DefinitionPtBr)

const storedContacts = {
  ...Crm1,
  ...freshStory(contactsResource),
  name: undefined,
  render: (args, context) => (
    <Reloadable>{Crm1.render?.(args, context)}</Reloadable>
  ),
} satisfies Story

const reloadPage = () =>
  userEvent.click(screen.getByRole('button', { name: 'Recarregar a página' }))

const expectTable = () =>
  waitFor(() => expect(screen.getByRole('table')).toBeVisible())

const expectBoard = () =>
  waitFor(() => {
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.getAllByText('Em negociação').length).toBeGreaterThan(0)
  })

const inDisplay = async (role: 'menuitem' | 'menuitemradio', name: string) => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  await userEvent.click(screen.getByRole('button', { name: /^Exibição/ }))
  const menu = within(await screen.findByRole('menu'))
  await userEvent.click(menu.getByRole(role, { name }))
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openViews = async (current: string) => {
  await userEvent.click(await screen.findByRole('button', { name: current }))
  return within(await screen.findByRole('dialog'))
}

export const ContactsLoadBeforeTheyShow: Story = {
  ...storedContacts,
  play: async ({ canvasElement }) => {
    await expectSkeletonWhilePending(canvasElement)
    await expect(screen.queryByText(firstContact.name)).toBeNull()
    await expect(await screen.findByText(firstContact.name)).toBeVisible()
  },
}

export const ContactsComeBackWithTheUnsavedChanges: Story = {
  ...storedContacts,
  play: async () => {
    await screen.findByText(firstContact.name)
    await inDisplay('menuitemradio', 'Kanban')
    await expectBoard()
    await reloadPage()
    await screen.findByText(firstContact.name)
    await expectBoard()
    await expect(localStorage.getItem(contactsDraft)).toContain('kanban')
  },
}

export const ContactsComeBackGrouped: Story = {
  ...storedContacts,
  ...freshStory(contactsResource, { groupBy: 'stage' }),
  play: async () => {
    await screen.findByText(firstContact.name)
    for (const { label } of contactStages)
      await expect(
        screen.getAllByRole('row', { name: new RegExp(`${label} ?\\d+$`) }),
      ).toHaveLength(1)
  },
}

export const ContactsComeBackWithThePreference: Story = {
  ...storedContacts,
  play: async () => {
    await screen.findByText(firstContact.name)
    await inDisplay('menuitemradio', 'Kanban')
    await expectBoard()
    await inDisplay('menuitem', 'Salvar preferência')
    await screen.findByText('Preferência salva')
    await expect(localStorage.getItem(contactsDraft)).toBeNull()
    await reloadPage()
    await screen.findByText(firstContact.name)
    await expectBoard()
  },
}

export const ContactsComeBackWithASavedView: Story = {
  ...storedContacts,
  play: async () => {
    await screen.findByText(firstContact.name)
    await inDisplay('menuitemradio', 'Kanban')
    await expectBoard()
    await userEvent.click(
      (await openViews('Todos os contatos')).getByRole('button', {
        name: 'Nova visualização',
      }),
    )
    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Nome' }),
      'Funil{Enter}',
    )
    await screen.findByText('Visualização salva')
    await screen.findByRole('button', { name: 'Funil' })
    await inDisplay('menuitemradio', 'Tabela')
    await expectTable()
    await screen.findByRole('button', { name: 'Funil (alterada)' })

    localStorage.removeItem(contactsDraft)
    await reloadPage()
    await screen.findByText(firstContact.name)
    await expectTable()
    await userEvent.click(
      (await openViews('Todos os contatos')).getByRole('button', {
        name: 'Funil',
      }),
    )
    await screen.findByText(firstContact.name)
    await expectBoard()
  },
}

export const ContactsKeepTheChangesASaveLost: Story = {
  ...storedContacts,
  beforeEach: async (context) => {
    await storedContacts.beforeEach(context)
    context.msw.use(
      http.put(
        `${collectionPath(crm1DefinitionPtBr.key)}/preference`,
        () => new HttpResponse(null, { status: 500 }),
      ),
    )
  },
  play: async () => {
    await screen.findByText(firstContact.name)
    await inDisplay('menuitemradio', 'Kanban')
    await inDisplay('menuitem', 'Salvar preferência')
    await screen.findByText('Não foi possível salvar')
    await reloadPage()
    await screen.findByText(firstContact.name)
    await expectBoard()
  },
}

export const ContactsIgnoreStoredIdsThatLeft: Story = {
  ...storedContacts,
  beforeEach: async (context) => {
    await storedContacts.beforeEach(context)
    localStorage.setItem(
      contactsDraft,
      JSON.stringify({
        value: {
          savedViewId: 'gone',
          state: {
            filters: { gone: 'x' },
            layout: 'gone',
            sort: { direction: 'asc', id: 'gone' },
            visibleColumns: ['name', 'gone'],
          },
        },
        version: 1,
      }),
    )
  },
  play: async () => {
    await screen.findByText(firstContact.name)
    await expectTable()
    await expect(
      screen.getByRole('button', { name: 'Todos os contatos' }),
    ).toBeVisible()
    await expect(
      screen.queryByRole('columnheader', { name: 'Telefone' }),
    ).toBeNull()
  },
}

export const ContactsKeepAChangeOnTheServer: Story = {
  ...storedContacts,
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
        groupBy: null,
        page: 1,
        pageSize: null,
        search: '',
        sort: null,
        view: null,
      }),
    })
    await waitFor(async () => {
      const saved = await fetch(`${contactsResource.path}?${leadsOnTheServer}`)
      const { records } =
        (await saved.json()) as CollectionPage<CrmContactsRecord>
      expect(records.map((record) => record.id)).toContain(firstContact.id)
    })
    await expect(
      (await rowOf()).getByRole('combobox', { name: 'Etapa: Lead' }),
    ).toBeVisible()
    await reloadPage()
    await expect(
      await screen.findByRole('row', {
        name: new RegExp(firstContact.name),
      }),
    ).toHaveTextContent('Lead')
  },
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
    defaultState: { ...leadsList, selectedIds: [firstLead.id] },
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

export const LeadsMountOnceInTheList: LeadsStory = {
  ...leads,
  args: {
    ...leads.args,
    definition: crm2DefinitionPtBr,
    defaultState: leadsList,
  },
  ...mountsOnce(pendingArgs, {
    block: Crm2Block,
    footer: false,
    header: true,
    mode: 'list',
    recordText: firstLead.title,
  }),
  tags: ['!dev', '!autodocs'],
}

export const LeadsMountOnceInTheKanban: LeadsStory = {
  ...leads,
  args: { ...leads.args, definition: crm2DefinitionPtBr },
  ...mountsOnce(pendingArgs, {
    block: Crm2Block,
    footer: false,
    mode: 'kanban',
    recordText: firstLead.title,
  }),
  tags: ['!dev', '!autodocs'],
}

/** The board and its columns end where the screen does, whatever the number of cards. */
const expectColumnsToFillTheScreen = async () => {
  const slot = (name: string) => [
    ...document.querySelectorAll<HTMLElement>(`[data-slot="${name}"]`),
  ]
  await waitFor(() =>
    expect(
      slot('kanban-column').filter((column) => column.offsetHeight > 0).length,
    ).toBeGreaterThan(1),
  )
  const bottom = slot('collection')[0].getBoundingClientRect().bottom
  for (const column of slot('kanban-column'))
    if (column.offsetHeight > 0)
      await expect(
        Math.abs(column.getBoundingClientRect().bottom - bottom),
      ).toBeLessThanOrEqual(1)
}

const inShortScreen: Decorator = (Story) => (
  <div className="h-96">
    <Story />
  </div>
)

/** The records scroll inside the screen: the header and the pagination stay in place and the page does not grow. */
const expectRecordsToScroll = async (
  canvasElement: HTMLElement,
  { header, viewport }: Readonly<{ header: string; viewport: string }>,
) => {
  const area = await waitFor(() => {
    const node = canvasElement.querySelector<HTMLElement>(viewport)
    if (!node) throw new Error('The records are not on screen')
    return node
  })
  await waitFor(() =>
    expect(area.scrollHeight).toBeGreaterThan(area.clientHeight),
  )
  const topOf = (selector: string) =>
    Math.round(
      canvasElement.querySelector(selector)?.getBoundingClientRect().top ??
        Number.NaN,
    )
  const pagination = '[data-slot="collection-pagination"]'
  const before = [topOf(header), topOf(pagination)]
  area.scrollTop = area.scrollHeight
  await waitFor(() => expect(area.scrollTop).toBeGreaterThan(0))
  await expect([topOf(header), topOf(pagination)]).toEqual(before)
  const screenBottom = canvasElement
    .querySelector('[data-slot="collection"]')
    ?.getBoundingClientRect().bottom
  await expect(
    canvasElement.querySelector(pagination)?.getBoundingClientRect().bottom,
  ).toBeLessThanOrEqual((screenBottom ?? 0) + 1)
}

export const ContactsColumnsFillTheScreen: Story = {
  args: {
    defaultState: { groupBy: 'stage', layout: 'kanban' },
    definition: crm1DefinitionPtBr,
    records: [firstContact],
  },
  decorators: [inViewport],
  play: expectColumnsToFillTheScreen,
  tags: ['!dev', '!autodocs'],
}

export const LeadsColumnsFillTheScreen: LeadsStory = {
  ...leads,
  args: { ...leads.args, records: [firstLead] },
  decorators: [inViewport],
  play: expectColumnsToFillTheScreen,
  tags: ['!dev', '!autodocs'],
}

export const ContactsScrollInTheTable: Story = {
  args: {
    defaultState: { layout: 'datatable' },
    definition: crm1DefinitionPtBr,
  },
  decorators: [inShortScreen],
  play: ({ canvasElement }) =>
    expectRecordsToScroll(canvasElement, {
      header: 'thead',
      viewport: '[data-slot="data-table-viewport"]',
    }),
  tags: ['!dev', '!autodocs'],
}

export const LeadsScrollInTheList: LeadsStory = {
  ...leads,
  args: { ...leads.args, defaultState: leadsList, pageCount: 1, total: 10 },
  decorators: [inShortScreen],
  play: ({ canvasElement }) =>
    expectRecordsToScroll(canvasElement, {
      header: '[data-slot="list-view-header"]',
      viewport: '[data-slot="list-view"] [data-slot="scroll-area-viewport"]',
    }),
  tags: ['!dev', '!autodocs'],
}

export const LeadsCardOffersWhatTheContactCardDoes: LeadsStory = {
  ...leads,
  args: { ...leads.args, records: [firstLead] },
  play: async ({ args, canvasElement }) => {
    const { id, relatedCounts, summary, title } = firstLead
    const canvas = within(canvasElement)
    const cardSummary = await canvas.findByText(String(summary))
    await expect(
      cardSummary.getBoundingClientRect().height,
    ).toBeLessThanOrEqual(
      2 * Number.parseFloat(getComputedStyle(cardSummary).lineHeight) + 1,
    )
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Tarefas de ${title}: ${relatedCounts.task}`,
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Criar tarefa' }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'createRelated',
      payload: { id, kind: 'task' },
      type: 'event',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const LeadsSaveThePreference: LeadsStory = savedPreferenceStory(
  leadsResource,
  { groupBy: null, layout: 'list', pageSize: 50 },
  Crm2,
)
