import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  CollectionView,
  type CollectionViewCellProps,
  type CollectionViewProps,
  type CollectionViewStateOf,
  collectionViewType,
  defineCollectionParts,
  defineCollectionView,
  initialCollectionViewState,
} from '@tc96/ui/patterns'
import { useMemo, useState } from 'react'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

interface Campaign {
  readonly channel: string
  readonly id: string
  readonly name: string
  readonly spend: number
}

const campaignsView = defineCollectionView({
  columns: [
    { grow: true, id: 'name', size: 260, sort: 'name' },
    { id: 'channel', size: 160 },
    { align: 'end', id: 'spend', size: 160, sort: 'spend' },
  ],
  defaults: { sort: { direction: 'desc', id: 'spend' } },
  key: 'campaigns',
  labels: {
    columns: { channel: 'Canal', name: 'Campanha', spend: 'Investimento' },
    sorts: { name: 'Campanha', spend: 'Investimento' },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'name', type: collectionViewType<Campaign>() },
  sorts: ['name', 'spend'],
  texts: { title: 'Campanhas' },
})

type CampaignCellProps = CollectionViewCellProps<typeof campaignsView>

function NameCell({ record }: CampaignCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function ChannelCell({ record }: CampaignCellProps) {
  return <span className="truncate">{record.channel}</span>
}

function SpendCell({ locale, record }: CampaignCellProps) {
  return (
    <span className="tabular-nums">
      {new Intl.NumberFormat(locale, {
        currency: 'BRL',
        style: 'currency',
      }).format(record.spend)}
    </span>
  )
}

const campaignsParts = defineCollectionParts(campaignsView, {
  cells: { channel: ChannelCell, name: NameCell, spend: SpendCell },
})

const campaigns: readonly Campaign[] = [
  { channel: 'Busca', id: 'c1', name: 'Black Friday', spend: 18_400 },
  { channel: 'Social', id: 'c2', name: 'Aniversário da marca', spend: 7_250 },
  { channel: 'E-mail', id: 'c3', name: 'Carrinho abandonado', spend: 1_980 },
  { channel: 'Display', id: 'c4', name: 'Volta às aulas', spend: 12_600 },
]

type CampaignsState = CollectionViewStateOf<typeof campaignsView>
type CampaignsProps = CollectionViewProps<typeof campaignsView>

function sortedCampaigns(sort: CampaignsState['sort']): readonly Campaign[] {
  if (sort === null) return campaigns
  const factor = sort.direction === 'asc' ? 1 : -1
  return [...campaigns].sort((a, b) =>
    sort.id === 'name'
      ? a.name.localeCompare(b.name, 'pt-BR') * factor
      : (a.spend - b.spend) * factor,
  )
}

function Campaigns(
  props: Omit<CampaignsProps, 'definition' | 'parts' | 'records' | 'state'>,
) {
  const [state, setState] = useState(() =>
    initialCollectionViewState(campaignsView),
  )
  const records = useMemo(() => sortedCampaigns(state.sort), [state.sort])
  return (
    <CollectionView
      {...props}
      definition={campaignsView}
      onStateChange={(next, change) => {
        setState(next)
        props.onStateChange?.(next, change)
      }}
      parts={campaignsParts}
      records={records}
      state={state}
    />
  )
}

const meta = {
  component: Campaigns,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/HeaderSort',
} satisfies Meta<typeof Campaigns>

export default meta

type Story = StoryObj<typeof meta>

const onAction = fn()
const onStateChange = fn()

const clearReports = () => {
  onAction.mockClear()
  onStateChange.mockClear()
}

const tableOf = (container: HTMLElement) =>
  waitFor(() =>
    within(container).getByRole('table', { name: campaignsView.texts.title }),
  )

const headerOf = (table: HTMLElement, label: string) =>
  within(table).getByRole('columnheader', { name: label })

const firstCampaign = (table: HTMLElement) =>
  within(table).getAllByRole('row')[1]?.textContent ?? ''

export const Default: Story = {
  name: 'Header sort',
}

export const HeaderClickReportsOneSort: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const table = await tableOf(canvasElement)
    const { name, spend } = campaignsView.labels.columns
    await expect(headerOf(table, spend)).toHaveAttribute(
      'aria-sort',
      'descending',
    )
    await expect(headerOf(table, name)).not.toHaveAttribute('aria-sort')
    await expect(
      within(table).queryByRole('columnheader', {
        name: campaignsView.labels.columns.channel,
      }),
    ).not.toBeNull()

    await userEvent.click(
      within(headerOf(table, name)).getByRole('button', { name }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        sort: { direction: 'asc', id: 'name' },
      }),
      { sort: { direction: 'asc', id: 'name' }, type: 'sort' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(headerOf(table, name)).toHaveAttribute('aria-sort', 'ascending'),
    )
    await expect(headerOf(table, spend)).not.toHaveAttribute('aria-sort')
    await expect(firstCampaign(table)).toContain('Aniversário da marca')
  },
}

export const SortedHeaderFlipsTheDirection: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const table = await tableOf(canvasElement)
    const { spend } = campaignsView.labels.columns
    await expect(firstCampaign(table)).toContain('Black Friday')
    await userEvent.click(
      within(headerOf(table, spend)).getByRole('button', { name: spend }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ sort: { direction: 'asc', id: 'spend' } }),
      { sort: { direction: 'asc', id: 'spend' }, type: 'sort' },
    )
    await expect(onAction).not.toHaveBeenCalled()
    await waitFor(() =>
      expect(headerOf(table, spend)).toHaveAttribute('aria-sort', 'ascending'),
    )
    await expect(firstCampaign(table)).toContain('Carrinho abandonado')
  },
}
