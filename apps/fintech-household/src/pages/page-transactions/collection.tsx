import { TagIcon } from '@phosphor-icons/react'
import {
  finance1Parts,
  type FinancePartsOptions,
} from '@tc96/blocks/data/finance/finance-1'
import {
  Badge,
  type CollectionCellProps,
  CollectionSearchField,
  collectionType,
  defineCollectionParts,
  extendCollection,
} from '@tc96/ui/web'
import { createContext, useContext } from 'react'
import { transactionKindLabels } from '../../vocabulary.ts'
import type { TransactionRow } from './rows.ts'
import {
  collectionLabels,
  collectionTexts,
  readOnlyEmpty,
  searchLabel,
  situationLabels,
} from './vocabulary.ts'
import { finance1DefinitionPtBr } from '../../texts/finance-1-definition.ts'

const extended = extendCollection(finance1DefinitionPtBr, {
  remove: {
    actions: ['settle', 'owner', 'exportSelected', 'delete'],
    columns: ['feeType', 'client', 'case'],
    filters: ['kind', 'feeType'],
    groupings: ['client', 'case'],
    savedViews: true,
    savePreference: true,
    selection: true,
    sorts: ['client', 'updated'],
  },
  change: {
    columns: {
      account: { size: 240 },
      category: { size: 180 },
      due: { size: 120 },
      situation: { size: 130 },
      title: { size: 240 },
    },
    defaults: {
      sort: { direction: 'desc', id: 'due' },
      visibleColumns: [
        'title',
        'category',
        'account',
        'due',
        'situation',
        'amount',
      ],
    },
    filters: { stage: { options: ['open', 'overdue', 'settled'] } },
    labels: collectionLabels,
    texts: collectionTexts,
  },
  add: {
    columns: [
      {
        after: 'category',
        hideable: true,
        icon: 'tags',
        id: 'tags',
        size: 160,
      },
      {
        after: 'account',
        hideable: true,
        icon: 'installment',
        id: 'installment',
        size: 100,
      },
    ],
    filters: {
      category: { icon: 'category', options: 'categories' },
      tag: { icon: 'tags', options: 'tags' },
    },
    labels: {
      anyValue: { category: 'Todas', tag: 'Todas' },
      columns: { installment: 'Parcela', tags: 'Tags' },
      filters: { category: 'Categoria', tag: 'Tag' },
    },
  },
})

// `extendCollection` has validated it; `defineCollection` would type-check the labels of the removed columns again.
const fullDefinition = {
  ...extended,
  events: { search: collectionType<string>() },
  record: {
    ...extended.record,
    type: collectionType<TransactionRow>(),
  },
}

export type TransactionsDefinition = typeof fullDefinition

interface DefinitionOptions {
  /** Only the home records who paid. */
  home: boolean
  writes: boolean
}

function definitionFor({
  home,
  writes,
}: DefinitionOptions): TransactionsDefinition {
  const { create, ...rest } = fullDefinition
  const { owner: _ownerFilter, ...filters } = rest.filters
  const { owner: _ownerGrouping, ...groupings } = rest.groupings
  return {
    ...rest,
    ...(writes
      ? { create }
      : { texts: { ...rest.texts, empty: readOnlyEmpty } }),
    ...(home
      ? {}
      : {
          columns: rest.columns.filter(({ id }) => id !== 'owner'),
          filters,
          groupings,
        }),
  } as unknown as TransactionsDefinition
}

export const definitions = {
  home: {
    read: definitionFor({ home: true, writes: false }),
    write: definitionFor({ home: true, writes: true }),
  },
  separate: {
    read: definitionFor({ home: false, writes: false }),
    write: definitionFor({ home: false, writes: true }),
  },
}

/** The confirmed search text; the parts options of the block cannot carry it. */
export const SearchText = createContext('')

type RowCell = CollectionCellProps<TransactionsDefinition, FinancePartsOptions>

function Search({
  report,
}: Readonly<{
  report: (action: { event: 'search'; payload: string; type: 'event' }) => void
}>) {
  const value = useContext(SearchText)
  return (
    <CollectionSearchField
      label={searchLabel}
      onCommit={(payload) =>
        report({ event: 'search', payload, type: 'event' })
      }
      placeholder={searchLabel}
      value={value}
    />
  )
}

const situationVariants = {
  open: 'warning',
  overdue: 'error',
  settled: 'success',
} as const

export const SituationBadge = ({
  situation,
}: Readonly<{ situation: keyof typeof situationVariants }>) => (
  <Badge variant={situationVariants[situation]}>
    {situationLabels[situation]}
  </Badge>
)

export const transactionsParts = defineCollectionParts<
  TransactionsDefinition,
  FinancePartsOptions
>(fullDefinition, {
  ...finance1Parts,
  cells: {
    ...finance1Parts.cells,
    installment: ({ record, texts }: RowCell) => (
      <span className="tabular-nums">
        {record.installment
          ? `${record.installment.number}/${record.installment.count}`
          : texts.noValue}
      </span>
    ),
    kind: ({ record }: RowCell) => (
      <span>{transactionKindLabels[record.sourceKind]}</span>
    ),
    owner: (cell: RowCell) =>
      cell.record.sourceKind === 'expense' ? (
        finance1Parts.cells.owner(
          // The default cell reads none of what this definition changes.
          cell as unknown as Parameters<typeof finance1Parts.cells.owner>[0],
        )
      ) : (
        <span>{cell.texts.noValue}</span>
      ),
    situation: ({ record }: RowCell) => (
      <SituationBadge
        situation={record.situation as keyof typeof situationVariants}
      />
    ),
    tags: ({ catalogs, record, texts }: RowCell) => {
      const tags = (catalogs.tags ?? []).filter(({ id }) =>
        record.tagIds.includes(id),
      )
      return tags.length === 0 ? (
        <span>{texts.noValue}</span>
      ) : (
        <span className="flex min-w-0 gap-1">
          {tags.map(({ id, label }) => (
            <Badge key={id} variant="outline">
              {label}
            </Badge>
          ))}
        </span>
      )
    },
  },
  icons: { ...finance1Parts.icons, tags: TagIcon },
  slots: { toolbarStart: Search },
})
