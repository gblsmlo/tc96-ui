import {
  ArrowUUpLeftIcon,
  CheckCircleIcon,
  DownloadSimpleIcon,
  FlagIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import type {
  ActionBarGroup,
  ActionBarItem,
} from '@tc96/ui/patterns/action-bar/components/action-bar'
import type { FinanceSelectionOptions } from './contexts/definition'
import { FinanceAccountMark, financeAccountsFor } from './finance-accounts'
import { financeKindDirection } from './finance-options'
import type {
  FinanceAccount,
  FinanceEntry,
  FinanceOption,
  FinancePayment,
  FinanceReceivable,
  FinanceRecordBase,
} from './types'

function exportItem<TRecord extends FinanceRecordBase>({
  extras,
  labels,
  onDone,
  selectedRows,
}: FinanceSelectionOptions<TRecord>): ActionBarItem<TRecord>[] {
  const { onExportSelected } = extras
  if (!onExportSelected) return []
  return [
    {
      icon: <DownloadSimpleIcon aria-hidden="true" />,
      id: 'export',
      label: labels.exportSelected,
      onSelect: () => {
        onExportSelected(selectedRows.map((item) => item.id))
        onDone()
      },
    },
  ]
}

export function createEntriesSelectionActions(
  options: FinanceSelectionOptions<FinanceEntry>,
): ActionBarGroup<FinanceEntry>[] {
  const { extras, labels, onDone, owners, selectedRows } = options
  const {
    accounts = [],
    onBulkDelete,
    onBulkOwnerChange,
    onBulkSettle,
  } = extras
  const settleIds = selectedRows
    .filter((item) => item.canSettle)
    .map((item) => item.id)
  const editIds = selectedRows
    .filter((item) => item.canEdit)
    .map((item) => item.id)
  const choices = (
    choiceOptions: readonly FinanceOption[],
    ids: string[],
    apply: (recordIds: string[], value: string) => void,
  ): ActionBarItem<FinanceEntry>[] =>
    choiceOptions.map((option) => ({
      id: option.id,
      label: option.label,
      onSelect: () => {
        apply(ids, option.id)
        onDone()
      },
    }))

  const settleDirections = selectedRows
    .filter((item) => item.canSettle)
    .map((item) => financeKindDirection[item.kind])
  const settleAccounts = financeAccountsFor(accounts, settleDirections)
  const accountChoices = (
    choiceAccounts: readonly FinanceAccount[],
    ids: string[],
    apply: (recordIds: string[], value: string) => void,
  ): ActionBarItem<FinanceEntry>[] =>
    choiceAccounts.map((account) => ({
      icon: <FinanceAccountMark labels={labels} type={account.type} />,
      id: account.id,
      label: account.label,
      onSelect: () => {
        apply(ids, account.id)
        onDone()
      },
    }))

  const items: ActionBarItem<FinanceEntry>[] = []
  if (onBulkSettle)
    items.push({
      disabled: settleIds.length === 0 || settleAccounts.length === 0,
      icon: <CheckCircleIcon aria-hidden="true" />,
      id: 'settle',
      label: labels.settle,
      submenu: [
        {
          id: 'settle-account',
          items: accountChoices(settleAccounts, settleIds, onBulkSettle),
          label: labels.settleIn,
        },
      ],
    })
  if (onBulkOwnerChange)
    items.push({
      disabled: editIds.length === 0 || owners.length === 0,
      icon: <propertyIcons.person aria-hidden="true" />,
      id: 'owner',
      label: labels.owner,
      submenu: [
        {
          id: 'owner-member',
          items: choices(owners, editIds, onBulkOwnerChange),
          label: labels.assignTo,
        },
      ],
    })
  items.push(...exportItem(options))
  return [
    ...(items.length ? [{ id: 'bulk', items }] : []),
    ...(onBulkDelete
      ? [
          {
            id: 'delete',
            items: [
              {
                icon: <TrashIcon aria-hidden="true" />,
                id: 'delete',
                label: labels.delete,
                onSelect: () => {
                  onBulkDelete(selectedRows.map((item) => item.id))
                  onDone()
                },
                variant: 'destructive' as const,
              },
            ],
          },
        ]
      : []),
  ]
}

export function createReceivablesSelectionActions(
  options: FinanceSelectionOptions<FinanceReceivable>,
): ActionBarGroup<FinanceReceivable>[] {
  const { extras, labels, onDone, selectedRows } = options
  const { onMarkCollected } = extras
  const items: ActionBarItem<FinanceReceivable>[] = []
  if (onMarkCollected)
    items.push({
      icon: <CheckCircleIcon aria-hidden="true" />,
      id: 'collected',
      label: labels.markCollected,
      onSelect: () => {
        onMarkCollected(selectedRows.map((item) => item.id))
        onDone()
      },
    })
  items.push(...exportItem(options))
  return items.length ? [{ id: 'bulk', items }] : []
}

export function createPaymentsSelectionActions(
  options: FinanceSelectionOptions<FinancePayment>,
): ActionBarGroup<FinancePayment>[] {
  const { extras, labels, onDone, selectedRows } = options
  const { onBulkFlag, onBulkRefund } = extras
  const ids = selectedRows.map((item) => item.id)
  const items: ActionBarItem<FinancePayment>[] = []
  if (onBulkRefund)
    items.push({
      icon: <ArrowUUpLeftIcon aria-hidden="true" />,
      id: 'refund',
      label: labels.refund,
      onSelect: () => {
        onBulkRefund(ids)
        onDone()
      },
    })
  if (onBulkFlag)
    items.push({
      icon: <FlagIcon aria-hidden="true" />,
      id: 'flag',
      label: labels.flag,
      onSelect: () => {
        onBulkFlag(ids)
        onDone()
      },
    })
  items.push(...exportItem(options))
  return items.length ? [{ id: 'bulk', items }] : []
}
