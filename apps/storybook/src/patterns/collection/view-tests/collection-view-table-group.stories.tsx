import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBRVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import {
  CollectionView,
  type CollectionViewCellProps,
  type CollectionViewProps,
  type CollectionViewTableGroupProps,
  collectionViewType,
  defineCollectionParts,
  defineCollectionView,
} from '@tc96/ui/patterns'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'

interface Account {
  readonly arr: number
  readonly id: string
  readonly name: string
  readonly owner: string
  readonly region: 'north' | 'south'
}

const accountsView = defineCollectionView({
  columns: [
    { grow: true, id: 'name', size: 240 },
    { id: 'owner', size: 180 },
    { align: 'end', id: 'arr', size: 160 },
  ],
  defaults: { groupBy: 'region' },
  groupings: { region: { field: 'region', options: 'regions' } },
  key: 'accounts',
  labels: {
    columns: { arr: 'ARR', name: 'Conta', owner: 'Responsável' },
    groupings: { region: 'Região' },
  },
  layouts: { datagrid: true, datatable: true },
  record: { key: 'id', label: 'name', type: collectionViewType<Account>() },
  texts: { title: 'Contas por região' },
})

type AccountCellProps = CollectionViewCellProps<typeof accountsView>

const moneyOf = (locale: string, value: number) =>
  new Intl.NumberFormat(locale, {
    currency: 'BRL',
    maximumFractionDigits: 0,
    style: 'currency',
  }).format(value)

function NameCell({ record }: AccountCellProps) {
  return <span className="truncate font-medium">{record.name}</span>
}

function OwnerCell({ record }: AccountCellProps) {
  return <span className="truncate">{record.owner}</span>
}

function ArrCell({ locale, record }: AccountCellProps) {
  return <span className="tabular-nums">{moneyOf(locale, record.arr)}</span>
}

function RegionSubtotal({
  column,
  group,
  locale,
}: CollectionViewTableGroupProps<typeof accountsView>) {
  if (column === 'owner') {
    return (
      <span className="truncate font-normal text-muted-foreground">
        {[...new Set(group.records.map((record) => record.owner))].join(', ')}
      </span>
    )
  }
  if (column !== 'arr') return null
  const total = group.records.reduce((sum, record) => sum + record.arr, 0)
  return (
    <span
      className="font-semibold tabular-nums"
      data-group-value={group.value}
      data-subtotal="arr"
    >
      {moneyOf(locale, total)}
    </span>
  )
}

const accountsParts = defineCollectionParts(accountsView, {
  cells: { arr: ArrCell, name: NameCell, owner: OwnerCell },
  slots: { tableGroup: RegionSubtotal },
})

const regions = [
  { id: 'south', label: 'Sul' },
  { id: 'north', label: 'Norte' },
] as const

const accounts: readonly Account[] = [
  {
    arr: 120_000,
    id: 'a1',
    name: 'Atlas Saúde',
    owner: 'Bruna',
    region: 'south',
  },
  {
    arr: 80_000,
    id: 'a2',
    name: 'Pampa Agro',
    owner: 'Bruna',
    region: 'south',
  },
  {
    arr: 45_500,
    id: 'a3',
    name: 'Serra Têxtil',
    owner: 'Caio',
    region: 'south',
  },
  {
    arr: 210_000,
    id: 'a4',
    name: 'Amazônia Log',
    owner: 'Davi',
    region: 'north',
  },
  {
    arr: 64_000,
    id: 'a5',
    name: 'Rio Negro Pesca',
    owner: 'Davi',
    region: 'north',
  },
]

type AccountsProps = CollectionViewProps<typeof accountsView>

function Accounts(
  props: Omit<AccountsProps, 'catalogs' | 'definition' | 'parts' | 'records'>,
) {
  return (
    <CollectionView
      {...props}
      catalogs={{ regions }}
      definition={accountsView}
      parts={accountsParts}
      records={accounts}
    />
  )
}

const meta = {
  component: Accounts,
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/TableGroup',
} satisfies Meta<typeof Accounts>

export default meta

type Story = StoryObj<typeof meta>

const onAction = fn()
const onStateChange = fn()

const clearReports = () => {
  onAction.mockClear()
  onStateChange.mockClear()
}

const groupRowOf = (container: HTMLElement, label: string) =>
  waitFor(() => {
    const row = Array.from(
      container.querySelectorAll<HTMLElement>(
        '[data-slot="data-table-group-row"], [data-slot="data-grid-group-row"]',
      ),
    ).find((candidate) => candidate.textContent?.includes(label))
    if (row === undefined) throw new Error(`no group row for ${label}`)
    return row
  })

const groupCellOf = (row: HTMLElement, column: string) => {
  const cell = row.querySelector<HTMLElement>(`[data-column-id="${column}"]`)
  if (cell === null) throw new Error(`no group cell for ${column}`)
  return cell
}

const shownMoney = (value: number) =>
  moneyOf('pt-BR', value).replace(/\s/g, ' ')

const [{ label: south }, { label: north }] = regions

export const Default: Story = {
  name: 'Group row slot',
}

export const DataGrid: Story = {
  args: { defaultState: { layout: 'datagrid' } },
}

export const GroupRowShowsSubtotals: Story = {
  args: { onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const southRow = await groupRowOf(canvasElement, south)
    await expect(groupCellOf(southRow, 'arr')).toHaveTextContent(
      shownMoney(245_500),
    )
    await expect(
      within(groupCellOf(southRow, 'arr')).getByText(shownMoney(245_500)),
    ).toHaveAttribute('data-group-value', 'south')
    await expect(groupCellOf(southRow, 'owner')).toHaveTextContent(
      'Bruna, Caio',
    )
    await expect(groupCellOf(southRow, 'name')).toHaveTextContent(south)

    const northRow = await groupRowOf(canvasElement, north)
    await expect(groupCellOf(northRow, 'arr')).toHaveTextContent(
      shownMoney(274_000),
    )
    await expect(groupCellOf(northRow, 'owner')).toHaveTextContent('Davi')
    await expect(onStateChange).not.toHaveBeenCalled()
    await expect(onAction).not.toHaveBeenCalled()
  },
}

export const GroupRowShowsSubtotalsInTheDataGrid: Story = {
  args: { defaultState: { layout: 'datagrid' }, onAction, onStateChange },
  tags: ['!dev'],
  play: async ({ canvasElement }) => {
    clearReports()
    const grid = await waitFor(() =>
      within(canvasElement).getByRole('grid', {
        name: accountsView.texts.title,
      }),
    )
    const southRow = await groupRowOf(grid, south)
    await expect(groupCellOf(southRow, 'arr')).toHaveTextContent(
      shownMoney(245_500),
    )
    await expect(groupCellOf(southRow, 'owner')).toHaveTextContent(
      'Bruna, Caio',
    )
    await userEvent.click(
      within(southRow).getByRole('button', {
        name: ptBRVocabularyLabels.collection.collapseGroup.replace(
          '{group}',
          south,
        ),
      }),
    )
    await expect(onStateChange).toHaveBeenCalledTimes(1)
    await expect(onStateChange).toHaveBeenCalledWith(
      expect.objectContaining({ collapsedGroupIds: ['south'] }),
      { collapsed: true, groupId: 'south', type: 'collapseGroup' },
    )
    await expect(
      groupCellOf(await groupRowOf(grid, south), 'arr'),
    ).toHaveTextContent(shownMoney(245_500))
    await expect(onAction).not.toHaveBeenCalled()
  },
}
