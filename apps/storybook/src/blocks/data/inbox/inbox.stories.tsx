import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import {
  Inbox1 as Inbox1Block,
  type Inbox1Props,
} from '@tc96/blocks/data/inbox/inbox-1'
import { defineCollection } from '@tc96/patterns/collection/core'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import {
  expectBulkActionsDisabled,
  expectRecordsStayWhileReloading,
  reloadingA11y,
} from '../../../test-utils/reloading.ts'
import { entries, pageSize, readInbox } from './fixtures/inbox.ts'
import { inbox1DefinitionPtBr } from './fixtures/inbox-1-definition-texts.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { freshStory, storedStory } from '../shared/stored-story.ts'
import { inboxResource } from './fixtures/inbox-api.ts'
import { collectionDraftKey } from '../shared/collection-storage.ts'
import { Reloadable } from '../shared/reloadable.tsx'

const { items, total } = readInbox(entries)

const inViewport: Decorator = (Story) => (
  <div className="h-[calc(100dvh-2rem)]">
    <Story />
  </div>
)

const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(total / pageSize),
    records: items,
    total,
  },
  component: metaComponent<Inbox1Props>(Inbox1Block),
  parameters: {
    docs: {
      usage: `
import { ScalesIcon } from '@phosphor-icons/react'
import {
  Inbox1,
  inbox1Definition,
  inbox1Parts,
  inboxCategoryIcons,
} from '@tc96/blocks/data/inbox/inbox-1'
import { extendCollection, defineCollectionParts } from '@tc96/patterns/collection/index'

const view = extendCollection(inbox1Definition, {
  change: {
    columns: { entry: { size: 520 } },
    labels: { views: { court: 'Tribunais' } },
    texts: { title: 'Caixa de entrada' },
  },
})

const parts = defineCollectionParts(view, {
  ...inbox1Parts,
  options: {
    ...inbox1Parts.options,
    categoryIcons: { ...inboxCategoryIcons, court: ScalesIcon },
  },
})

export function InboxScreen({ records }) {
  return <Inbox1 definition={view} parts={parts} records={records} />
}
`,
    },
    layout: 'padded',
  },
  render: (args) => (
    <Inbox1Block definition={inbox1DefinitionPtBr} locale="pt-BR" {...args} />
  ),
  title: 'Blocks/Data/Inbox',
} satisfies Meta<Inbox1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Inbox1: Story = {
  ...storedStory(inboxResource),
  decorators: [inViewport],
  name: 'Inbox1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Inbox1Block}
      resource={inboxResource}
    />
  ),
}

const closeMenu = async () => {
  while (screen.queryAllByRole('menu').length > 0) {
    const open = screen.queryAllByRole('menu').length
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryAllByRole('menu').length).toBeLessThan(open),
    )
  }
}

export const DisplayMenuFiltersByReadState: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Exibição' }))
    const menu = within(await screen.findByRole('menu'))
    await expect(menu.getByText('Organizado por')).toBeVisible()
    await expect(menu.getByText('Filtrado por')).toBeVisible()
    await userEvent.click(menu.getByRole('menuitem', { name: /^Leitura/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Não lidas' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: { read: 'unread' }, page: 1 }),
      { filter: 'read', type: 'filter', value: 'unread' },
    )
    await closeMenu()

    await userEvent.click(canvas.getByRole('button', { name: 'Exibição (1)' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: {}, page: 1 }),
      { type: 'clearFilters' },
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

const [firstEntry] = items

export const Reloading: Story = {
  parameters: { a11y: reloadingA11y },
  args: { defaultState: { selectedIds: [firstEntry.id] }, pending: true },
  play: async ({ canvasElement }) => {
    await expectRecordsStayWhileReloading(
      canvasElement,
      firstEntry.title,
      'Carregando entradas',
    )
    await expectBulkActionsDisabled(
      canvasElement,
      'Ações das entradas selecionadas',
      'Limpar seleção',
    )
  },
  tags: ['!dev', '!autodocs'],
}

const unreadEntry = items.find((entry) => !entry.read) ?? firstEntry
const readEntry = items.find((entry) => entry.read) ?? firstEntry
const secondUnreadEntry =
  items.find((entry) => !entry.read && entry.id !== unreadEntry.id) ??
  firstEntry

const selectEntry = (canvas: ReturnType<typeof within>, title: string) =>
  userEvent.click(canvas.getByRole('checkbox', { name: `Selecionar ${title}` }))

const openDisplayItem = async (
  canvasElement: HTMLElement,
  triggerName: string,
  itemName: RegExp,
) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: triggerName }),
  )
  const menu = within(await screen.findByRole('menu'))
  await userEvent.click(menu.getByRole('menuitem', { name: itemName }))
}

export const RowReadButtonTogglesReadState: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Marcar ${unreadEntry.title} como lida`,
      }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      field: 'read',
      id: unreadEntry.id,
      type: 'edit',
      value: true,
    })
    await userEvent.click(
      canvas.getByRole('button', {
        name: `Marcar ${readEntry.title} como não lida`,
      }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      field: 'read',
      id: readEntry.id,
      type: 'edit',
      value: false,
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const MarkReadActionSendsOnlyUnreadIds: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await selectEntry(canvas, readEntry.title)
    const actions = within(
      await canvas.findByRole('toolbar', {
        name: 'Ações das entradas selecionadas',
      }),
    )
    await expect(
      actions.getByRole('button', { name: 'Marcar como lida' }),
    ).toBeDisabled()
    await selectEntry(canvas, unreadEntry.title)
    await selectEntry(canvas, secondUnreadEntry.title)
    await userEvent.click(
      actions.getByRole('button', { name: 'Marcar como lida' }),
    )
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'markRead',
      ids: [unreadEntry.id, secondUnreadEntry.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const OpenActionNeedsExactlyOneRow: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await selectEntry(canvas, unreadEntry.title)
    const actions = within(
      await canvas.findByRole('toolbar', {
        name: 'Ações das entradas selecionadas',
      }),
    )
    await expect(actions.getByRole('button', { name: 'Abrir' })).toBeEnabled()
    await selectEntry(canvas, readEntry.title)
    await expect(actions.getByRole('button', { name: 'Abrir' })).toBeDisabled()
    await selectEntry(canvas, readEntry.title)
    await userEvent.click(actions.getByRole('button', { name: 'Abrir' }))
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'open',
      ids: [unreadEntry.id],
      type: 'run',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const RowTriggerOpensEntry: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: `Abrir ${firstEntry.title}`,
      }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      id: firstEntry.id,
      type: 'open',
    })
  },
  tags: ['!dev', '!autodocs'],
}

export const SelectingRowsReportsIds: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await selectEntry(canvas, firstEntry.title)
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ selectedIds: [firstEntry.id] }),
      { selectedIds: [firstEntry.id], type: 'select' },
    )
    await userEvent.click(
      canvas.getByRole('checkbox', { name: 'Selecionar todas as entradas' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        selectedIds: items.map((entry) => entry.id),
      }),
      { selectedIds: items.map((entry) => entry.id), type: 'select' },
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CategorySwitcherReportsCategory: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Todos' }))
    const list = within(await screen.findByRole('dialog', { name: 'Todos' }))
    await userEvent.click(list.getByRole('button', { name: 'Agenda' }))
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 1, view: 'deadlines' }),
      { type: 'view', view: 'deadlines' },
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

    await userEvent.click(canvas.getByRole('button', { name: 'Agenda' }))
    const reopened = within(
      await screen.findByRole('dialog', { name: 'Agenda' }),
    )
    await userEvent.click(reopened.getByRole('button', { name: 'Todos' }))
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 1, view: null }),
      { type: 'view', view: null },
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
  tags: ['!dev', '!autodocs'],
}

const courtView = defineCollection({
  ...inbox1DefinitionPtBr,
  labels: {
    ...inbox1DefinitionPtBr.labels,
    views: { ...inbox1DefinitionPtBr.labels.views, court: 'Tribunais' },
  },
})
const courtEntry = items.find(
  (entry) => entry.kind === 'publication' || entry.kind === 'movement',
)

export const RenamedCategoryReachesTheRows: Story = {
  render: () => (
    <Inbox1Block
      locale="pt-BR"
      definition={courtView}
      pageCount={meta.args.pageCount}
      records={items}
      total={total}
    />
  ),
  play: async ({ canvasElement }) => {
    if (!courtEntry) throw new Error('The story needs a court entry.')
    const row = within(canvasElement).getByText(courtEntry.title).closest('tr')
    if (!row) throw new Error('The court entry has no row.')
    await expect(row).toHaveTextContent('Tribunais')
    await expect(row).not.toHaveTextContent('Jurídico')
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuFiltersByKind: Story = {
  play: async ({ args, canvasElement }) => {
    await openDisplayItem(canvasElement, 'Exibição', /^Motivo/)
    await expect(
      await screen.findByRole('menuitemradio', { name: 'Todos' }),
    ).toBeVisible()
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Nova publicação' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: { kind: 'publication' }, page: 1 }),
      { filter: 'kind', type: 'filter', value: 'publication' },
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuFiltersByReceivedTime: Story = {
  play: async ({ args, canvasElement }) => {
    await openDisplayItem(canvasElement, 'Exibição', /^Recebida/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Hoje' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ filters: { received: 'today' }, page: 1 }),
      { filter: 'received', type: 'filter', value: 'today' },
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const DisplayMenuSortsEntries: Story = {
  play: async ({ args, canvasElement }) => {
    await openDisplayItem(canvasElement, 'Exibição', /^Ordenação/)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Mais antigas' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'oldest' },
      }),
      { sort: { direction: 'asc', id: 'oldest' }, type: 'sort' },
    )
    await closeMenu()
  },
  tags: ['!dev', '!autodocs'],
}

export const PaginationGoesToNextPage: Story = {
  args: {
    defaultState: { pageSize: 10 },
    pageCount: 2,
    records: items.slice(0, 10),
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Próxima página' }),
    )
    await expect(args.onStateChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const OnlyTheRowsScroll: Story = {
  decorators: [
    (Story) => (
      <div className="h-80" data-testid="screen">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const lastEntry = await canvas.findByText(items.at(-1)?.title ?? '')
    const toolbar = canvas.getByRole('button', { name: 'Exibição' })
    const next = canvas.getByRole('button', { name: 'Próxima página' })
    const topOf = (element: HTMLElement) => element.getBoundingClientRect().top
    const before = [toolbar, next].map(topOf)
    const { bottom } = canvas.getByTestId('screen').getBoundingClientRect()
    await expect(next.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      bottom,
    )
    await expect(topOf(lastEntry)).toBeGreaterThan(bottom)

    lastEntry.scrollIntoView({ block: 'nearest' })
    await expect(topOf(lastEntry)).toBeLessThan(topOf(next))
    await expect([toolbar, next].map(topOf)).toEqual(before)
  },
  tags: ['!dev', '!autodocs'],
}

export const ReceivedTimeExposesHint: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getAllByRole('button', {
      name: firstEntry.received,
    })[0]
    await expect(trigger).toHaveAccessibleDescription(
      firstEntry.receivedHint ?? '',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const Inbox1SavesTheViewAndTheWayBack: Story = {
  ...freshStory(inboxResource),
  render: (args, context) => (
    <Reloadable>{Inbox1.render?.(args, context)}</Reloadable>
  ),
  play: async () => {
    const draft = collectionDraftKey(inbox1DefinitionPtBr)
    const chooseView = async (from: string, to: string) => {
      await userEvent.click(await screen.findByRole('button', { name: from }))
      const views = within(await screen.findByRole('dialog'))
      await userEvent.click(views.getByRole('button', { name: to }))
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    }
    const save = async () => {
      await userEvent.click(screen.getByRole('button', { name: 'Exibição' }))
      await userEvent.click(
        await screen.findByRole('menuitem', { name: 'Salvar preferência' }),
      )
      await waitFor(() => expect(localStorage.getItem(draft)).toBeNull())
    }
    const reload = () =>
      userEvent.click(
        screen.getByRole('button', { name: 'Recarregar a página' }),
      )

    await screen.findByText(firstEntry.title)
    await chooseView('Todos', 'Tarefas')
    await expect(localStorage.getItem(draft)).toContain('tasks')
    await save()
    await reload()
    await screen.findByRole('button', { name: 'Tarefas' })

    await chooseView('Tarefas', 'Todos')
    await save()
    await reload()
    await screen.findByText(firstEntry.title)
    await screen.findByRole('button', { name: 'Todos' })
  },
  tags: ['msw', '!dev', '!autodocs'],
}
