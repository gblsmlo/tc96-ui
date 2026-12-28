import {
  HourglassIcon,
  HouseIcon,
  ShoppingBagIcon,
  TargetIcon,
  ThumbsUpIcon,
  XIcon,
} from '@phosphor-icons/react'
import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  financeDefaultOptions,
  financeIcons,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceDateField,
  FinanceOwnerField,
  FinanceTitleCell,
} from '../shared/finance-fields'
import type { FinancePartsOptions } from '../shared/types'
import {
  PurchaseWishColumnTotal,
  PurchaseWishKanbanCard,
  PurchaseWishLinkCell,
  PurchaseWishPriorityCell,
  PurchaseWishScopeCell,
  PurchaseWishStageCell,
  PurchaseWishVotesCell,
  PurchaseWishWaitingCell,
} from './finance-13-cells'
import { finance13Definition } from './finance-13-definition'

export const finance13Parts = defineCollectionParts<
  typeof finance13Definition,
  FinancePartsOptions
>(finance13Definition, {
  cells: {
    title: FinanceTitleCell,
    price: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.priceCents}
        label={cell.labels.columns.price}
      />
    ),
    stage: PurchaseWishStageCell,
    priority: PurchaseWishPriorityCell,
    wantedBy: ({ catalogs, labels, record, texts }) => (
      <FinanceOwnerField
        label={labels.columns.wantedBy}
        owners={catalogs.people ?? []}
        placeholder={texts.noOwner}
        value={record.wantedById}
      />
    ),
    votes: PurchaseWishVotesCell,
    affordable: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.affordable}
        value={cell.record.affordableOn}
      />
    ),
    waiting: PurchaseWishWaitingCell,
    added: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.added}
        value={cell.record.addedOn}
      />
    ),
    scope: PurchaseWishScopeCell,
    link: PurchaseWishLinkCell,
  },
  icons: {
    ...financeIcons,
    buy: ShoppingBagIcon,
    drop: XIcon,
    goal: TargetIcon,
    link: propertyIcons.link,
    priority: propertyIcons.priority,
    scope: HouseIcon,
    votes: ThumbsUpIcon,
    waiting: HourglassIcon,
  },
  options: financeDefaultOptions,
  records: { kanban: PurchaseWishKanbanCard },
  slots: { kanbanGroup: PurchaseWishColumnTotal },
})
