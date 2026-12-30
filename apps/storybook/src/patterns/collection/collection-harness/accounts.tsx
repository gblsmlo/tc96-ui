import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionTableGroupProps,
  collectionType,
  defineCollection,
  defineCollectionParts,
} from '@tc96/patterns'

interface Account {
  readonly arr: number
  readonly id: string
  readonly name: string
  readonly owner: string
  readonly region: 'north' | 'south'
}

export const accountsView = defineCollection({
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
  record: {
    key: 'id',
    label: 'name',
    type: collectionType<Account>(),
  },
  texts: { title: 'Contas por região' },
})

type AccountCellProps = CollectionCellProps<typeof accountsView>

export const formatMoney = (locale: string, value: number) =>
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
  return <span className="tabular-nums">{formatMoney(locale, record.arr)}</span>
}

function RegionSubtotal({
  column,
  group,
  locale,
}: CollectionTableGroupProps<typeof accountsView>) {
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
      {formatMoney(locale, total)}
    </span>
  )
}

const accountsParts = defineCollectionParts(accountsView, {
  cells: {
    arr: ArrCell,
    name: NameCell,
    owner: OwnerCell,
  },
  slots: { tableGroup: RegionSubtotal },
})

export const regions = [
  { id: 'south', label: 'Sul' },
  { id: 'north', label: 'Norte' },
] as const

const accountRows: readonly Account[] = [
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

type AccountsProps = CollectionProps<typeof accountsView>

export function Accounts(
  props: Omit<AccountsProps, 'catalogs' | 'definition' | 'parts' | 'records'>,
) {
  return (
    <Collection
      locale="pt-BR"
      {...props}
      catalogs={{ regions: regions }}
      definition={accountsView}
      parts={accountsParts}
      records={accountRows}
    />
  )
}
