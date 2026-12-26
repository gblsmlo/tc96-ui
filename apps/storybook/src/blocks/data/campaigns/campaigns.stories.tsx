import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Campaigns1,
  type Campaigns1Props,
} from '@tc96/blocks/data/campaigns/campaigns-1'
import { ptBRVocabularyLabels as labels } from '@tc96/primitives/lib/vocabulary'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { metaComponent } from '../../../test-utils/meta-component.ts'
import { campaigns, pageSize } from './fixtures/campaigns.ts'
import { campaigns1DefinitionPtBr } from './fixtures/campaigns-1-definition-texts.ts'
import { CollectionScreen } from '../shared/collection-screen.tsx'
import { Reloadable } from '../shared/reloadable.tsx'
import { freshStory, storedStory } from '../shared/stored-story.ts'
import { campaignsResource } from './fixtures/campaigns-api.ts'
import { savedPreferenceStory } from '../shared/saved-preference.tsx'

const meta = {
  args: {
    onAction: fn(),
    onStateChange: fn(),
    pageCount: Math.ceil(campaigns.length / pageSize),
    records: campaigns.slice(0, pageSize),
    search: '',
    total: campaigns.length,
  },
  component: metaComponent<Campaigns1Props>(Campaigns1),
  parameters: {
    docs: {
      usage: `
import { Campaigns1 } from '@tc96/blocks/data/campaigns/campaigns-1'

export function CampaignsScreen({ campaigns, search, page, state, onStateChange, onAction }) {
  return (
    <Campaigns1
      onAction={onAction}
      onStateChange={onStateChange}
      pageCount={page.count}
      records={campaigns}
      search={search}
      state={state}
      total={page.total}
    />
  )
}
`,
    },
    layout: 'padded',
  },
  render: (args) => (
    <Campaigns1
      definition={campaigns1DefinitionPtBr}
      locale="pt-BR"
      {...args}
    />
  ),
  title: 'Blocks/Data/Campaigns',
} satisfies Meta<Campaigns1Props>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  ...storedStory(campaignsResource),
  name: 'Campaigns1',
  render: (args) => (
    <CollectionScreen
      locale="pt-BR"
      {...args}
      block={Campaigns1}
      resource={campaignsResource}
    />
  ),
}

export const Loading: Story = {
  args: { pending: true, records: [] },
  tags: ['!dev'],
}

export const LoadError: Story = {
  args: { error: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByText(campaigns1DefinitionPtBr.texts.errorTitle),
    ).toBeInTheDocument()
    await userEvent.click(
      canvas.getByRole('button', { name: labels.viewStatus.retry }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      type: 'retry',
    })
  },
  tags: ['!dev', '!autodocs'],
}

const [spring] = campaigns

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const tableOf = (container: HTMLElement) =>
  within(container).getByRole('table', {
    name: campaigns1DefinitionPtBr.texts.title,
  })

const rowOf = (name: string) => {
  const row = screen
    .getAllByRole('row')
    .find((candidate) => within(candidate).queryByText(name) !== null)
  if (!row) throw new Error(`No row for ${name}`)
  return row
}

const openDisplay = async (container: HTMLElement) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(labels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

const chooseInDisplay = async (
  container: HTMLElement,
  item: string,
  option: string,
) => {
  const menu = await openDisplay(container)
  await userEvent.click(menu.getByRole('menuitem', { name: startsWith(item) }))
  await userEvent.click(
    await screen.findByRole('menuitemradio', { name: startsWith(option) }),
  )
}

const closeMenus = async () => {
  await userEvent.keyboard('{Escape}')
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

export const CellsDescribeTheMetrics: Story = {
  play: async () => {
    const row = within(rowOf(spring.name))
    await expect(row.getByText('80% do orçamento')).toBeVisible()
    await expect(row.getByText('ROAS 5,2x, meta 4,5x')).toBeInTheDocument()
    await expect(row.getByText('46% de novos compradores')).toBeInTheDocument()
    await expect(
      row.getByText(/^Tendência de \d+ para \d+ no período$/),
    ).toBeInTheDocument()
    await expect(row.getByText('Alta favorável de')).toBeInTheDocument()
    await expect(row.getByText('Queda favorável de')).toBeInTheDocument()
    await expect(
      rowOf(spring.name).querySelector('[data-slot="sparkline"] path'),
    ).toHaveAttribute('d', expect.stringMatching(/^M/))
  },
  tags: ['!dev', '!autodocs'],
}

export const ToolbarReportsSearchExportAndCreate: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(
      canvas.getByRole('searchbox', {
        name: campaigns1DefinitionPtBr.texts.search,
      }),
      'v{Enter}',
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'search',
      payload: 'v',
      type: 'event',
    })
    await userEvent.click(
      canvas.getByRole('button', {
        name: campaigns1DefinitionPtBr.texts.export,
      }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({
      event: 'export',
      payload: null,
      type: 'event',
    })
    await userEvent.click(
      canvas.getByRole('button', {
        name: campaigns1DefinitionPtBr.texts.create,
      }),
    )
    await expect(args.onAction).toHaveBeenLastCalledWith({ type: 'create' })
    await expect(args.onAction).toHaveBeenCalledTimes(3)
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const RowMenuRunsAnAction: Story = {
  play: async ({ args }) => {
    await expect(
      screen.queryByRole('button', { name: `Abrir ${spring.name}` }),
    ).toBeNull()
    await userEvent.click(
      within(rowOf(spring.name)).getByRole('button', {
        name: `Ações de ${spring.name}`,
      }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', {
        name: campaigns1DefinitionPtBr.labels.actions.pause,
      }),
    )
    await expect(args.onAction).toHaveBeenCalledTimes(1)
    await expect(args.onAction).toHaveBeenCalledWith({
      action: 'pause',
      ids: [spring.id],
      type: 'run',
    })
    await expect(args.onStateChange).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const SortReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    await chooseInDisplay(
      canvasElement,
      labels.viewSettings.sortBy,
      campaigns1DefinitionPtBr.labels.sorts.spend,
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'spend' } }),
      { sort: { direction: 'asc', id: 'spend' }, type: 'sort' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await expect(
      tableOf(canvasElement).querySelector(
        '[data-slot="collection-sort-header"]',
      ),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const StatusFilterReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    await chooseInDisplay(
      canvasElement,
      campaigns1DefinitionPtBr.labels.filters.status,
      campaigns1DefinitionPtBr.labels.options.status.paused,
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ filters: { status: 'paused' } }),
      { filter: 'status', type: 'filter', value: 'paused' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const DensityReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    const table = tableOf(canvasElement)
    await expect(table).toHaveAttribute('data-density', 'medium')
    await chooseInDisplay(
      canvasElement,
      labels.viewSettings.density,
      labels.viewDensity.compact,
    )
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ density: 'compact' }),
      { density: 'compact', type: 'density' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(tableOf(canvasElement)).toHaveAttribute('data-density', 'compact'),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const HiddenColumnReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    const trend = campaigns1DefinitionPtBr.labels.columns.trend
    const menu = await openDisplay(canvasElement)
    await userEvent.click(menu.getByRole('menuitemcheckbox', { name: trend }))
    await closeMenus()
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        visibleColumns: expect.not.arrayContaining(['trend']),
      }),
      expect.objectContaining({ type: 'visibleColumns' }),
    )
    await expect(args.onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(
        within(tableOf(canvasElement)).queryByRole('columnheader', {
          name: trend,
        }),
      ).toBeNull(),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const PageReportsOnce: Story = {
  args: {
    defaultState: { pageSize: 10 },
    pageCount: 2,
    records: campaigns.slice(0, 10),
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', {
        name: labels.collection.nextPage,
      }),
    )
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
      { page: 2, type: 'page' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const PageSizeReportsOnce: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('combobox', {
        name: labels.collection.pageSize,
      }),
    )
    await userEvent.click(await screen.findByRole('option', { name: '50' }))
    await expect(args.onStateChange).toHaveBeenCalledTimes(1)
    await expect(args.onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 50 }),
      { pageSize: 50, type: 'pageSize' },
    )
    await expect(args.onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const TheFilterComesBackWithoutASave: Story = {
  ...freshStory(campaignsResource),
  play: async ({ canvasElement }) => {
    await screen.findByText(spring.name)
    await chooseInDisplay(
      canvasElement,
      campaigns1DefinitionPtBr.labels.filters.status,
      campaigns1DefinitionPtBr.labels.options.status.paused,
    )
    await closeMenus()
    await waitFor(() => expect(screen.queryByText(spring.name)).toBeNull())
    const paused = campaigns.find(({ status }) => status === 'paused')
    await userEvent.click(
      screen.getByRole('button', { name: 'Recarregar a página' }),
    )
    await expect(await screen.findByText(paused?.name ?? '')).toBeVisible()
    await expect(screen.queryByText(spring.name)).toBeNull()
  },
  render: (args, context) => (
    <Reloadable>{Default.render?.(args, context)}</Reloadable>
  ),
}

export const Campaigns1SavesThePreference: Story = savedPreferenceStory(
  campaignsResource,
  { pageSize: 50 },
  Default,
)
