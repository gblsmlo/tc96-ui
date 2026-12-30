import {
  Collection,
  type CollectionCellProps,
  type CollectionProps,
  type CollectionStateOf,
  collectionType,
  defineCollection,
  defineCollectionParts,
  initialCollectionState,
} from '@tc96/patterns'
import { useMemo, useState } from 'react'

interface Campaign {
  readonly channel: string
  readonly id: string
  readonly name: string
  readonly spend: number
}

export const campaignsView = defineCollection({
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
  record: {
    key: 'id',
    label: 'name',
    type: collectionType<Campaign>(),
  },
  sorts: ['name', 'spend'],
  texts: { title: 'Campanhas' },
})

type CampaignCellProps = CollectionCellProps<typeof campaignsView>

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
  cells: {
    channel: ChannelCell,
    name: NameCell,
    spend: SpendCell,
  },
})

const campaignRows: readonly Campaign[] = [
  { channel: 'Busca', id: 'c1', name: 'Black Friday', spend: 18_400 },
  { channel: 'Social', id: 'c2', name: 'Aniversário da marca', spend: 7_250 },
  { channel: 'E-mail', id: 'c3', name: 'Carrinho abandonado', spend: 1_980 },
  { channel: 'Display', id: 'c4', name: 'Volta às aulas', spend: 12_600 },
]

type CampaignsState = CollectionStateOf<typeof campaignsView>

type CampaignsProps = CollectionProps<typeof campaignsView>

function sortCampaigns(sort: CampaignsState['sort']): readonly Campaign[] {
  if (sort === null) return campaignRows
  const factor = sort.direction === 'asc' ? 1 : -1
  return [...campaignRows].sort((a, b) =>
    sort.id === 'name'
      ? a.name.localeCompare(b.name, 'pt-BR') * factor
      : (a.spend - b.spend) * factor,
  )
}

export function SortableCampaigns(
  props: Omit<CampaignsProps, 'definition' | 'parts' | 'records' | 'state'>,
) {
  const [state, setState] = useState(() =>
    initialCollectionState(campaignsView),
  )
  const records = useMemo(() => sortCampaigns(state.sort), [state.sort])
  return (
    <Collection
      locale="pt-BR"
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
