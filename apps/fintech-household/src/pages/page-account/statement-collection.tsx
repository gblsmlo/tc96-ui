import {
  finance3Parts,
  type FinancePartsOptions,
} from '@tc96/blocks/data/finance/finance-3'
import {
  type CollectionCellProps,
  defineCollectionParts,
  extendCollection,
} from '@tc96/ui/web'
import type { ReactNode } from 'react'
import { collectionLabels, collectionTexts } from './vocabulary.ts'
import { finance3DefinitionPtBr } from '../../texts/finance-3-definition.ts'

const extended = extendCollection(finance3DefinitionPtBr, {
  remove: {
    columns: ['reason'],
    create: true,
    filters: ['account', 'period'],
    savedViews: true,
    savePreference: true,
  },
  change: {
    columns: {
      amount: { size: 130 },
      balance: { size: 140 },
      category: { size: 140 },
      counterpartAccount: { size: 160 },
      day: { size: 100 },
      title: { size: 240 },
    },
    defaults: {
      visibleColumns: [
        'day',
        'title',
        'counterpartAccount',
        'category',
        'amount',
        'balance',
      ],
    },
    labels: collectionLabels,
    texts: collectionTexts,
  },
})

// One account and one view: a switcher of views would offer no choice.
const { views: _views, ...statementDefinition } = extended
export { statementDefinition }

type Cell = CollectionCellProps<typeof statementDefinition, FinancePartsOptions>

const Amount = finance3Parts.cells.amount as unknown as (
  cell: Cell,
) => ReactNode

/** Without the export button and its error notice: this app exports nothing. */
export const statementParts = defineCollectionParts<
  typeof statementDefinition,
  FinancePartsOptions
>(statementDefinition, {
  cells: {
    ...(finance3Parts.cells as unknown as object),
    // The opening line is a balance, not a movement.
    amount: (cell: Cell) =>
      cell.record.kind === 'opening' ? (
        <span>{cell.texts.noValue}</span>
      ) : (
        <Amount {...cell} />
      ),
  },
  icons: finance3Parts.icons,
  options: finance3Parts.options,
} as unknown as Parameters<
  typeof defineCollectionParts<typeof statementDefinition, FinancePartsOptions>
>[1])
