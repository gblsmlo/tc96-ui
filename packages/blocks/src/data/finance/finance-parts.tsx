import {
  type CollectionCellProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import {
  DataSelect,
  dataSelectOptions,
} from '../shared/properties/data-properties'
import {
  FinanceAccountText,
  FinanceTransferAccounts,
  financeAccountOptions,
  financeAccountsFor,
  financeAccountTypeOf,
} from './finance-accounts'
import {
  financeChargeAppearance,
  financeDefaultOptions,
  financeIcons,
  financeKindAppearance,
  financePaymentMethodIcons,
  financePaymentStatusAppearance,
  financeSituationAppearance,
  financeStageOptions,
} from './finance-appearance'
import { financeClientMoneyDefinition } from './finance-client-money-definition'
import { financeEntriesDefinition } from './finance-entries-definition'
import {
  FinanceAmountField,
  FinanceCatalogField,
  FinanceDateField,
  FinanceDueField,
  FinanceOwnerField,
  FinanceSelectField,
  FinanceStageField,
  FinanceTextField,
  FinanceTitleCell,
  FinanceToneTextField,
} from './finance-fields'
import { financeLabels } from './finance-labels'
import {
  financeCategoryDirectionOf,
  financeChargeStatuses,
  financeEntryKinds,
  financeFeeTypes,
  financeKindDirection,
  financePaymentStatuses,
  financeSignDirection,
  financeSituations,
  formatFinanceDay,
} from './finance-options'
import { financePaymentsDefinition } from './finance-payments-definition'
import { financeReceivablesDefinition } from './finance-receivables-definition'
import {
  FinanceExportButton,
  FinanceExportErrorNotice,
  FinanceTruncatedNotice,
} from './finance-slots'
import { financeStatementDefinition } from './finance-statement-definition'
import type { FinanceChargeStatus, FinancePartsOptions } from './types'

const { chargeStatuses, kinds, paymentStatuses, situations } = financeLabels

type EntryCell = CollectionCellProps<
  typeof financeEntriesDefinition,
  FinancePartsOptions
>

const entryStageOptions = financeStageOptions(
  financeSituations,
  situations,
  financeSituationAppearance,
)

const kindOptions = dataSelectOptions(
  financeEntryKinds,
  kinds,
  financeKindAppearance,
)

function AccountCell(cell: EntryCell) {
  const { labels, options, record, report, texts } = cell
  const label = labels.columns.account
  const { accounts } = options
  if (record.counterpartAccountId) {
    const describe = (id: string | null) => {
      const account = accounts.find((option) => option.id === id)
      return {
        label: account?.label ?? texts.noValue,
        type: account ? account.type : null,
      }
    }
    return (
      <FinanceTransferAccounts
        from={describe(record.accountId)}
        texts={texts}
        to={describe(record.counterpartAccountId)}
      />
    )
  }
  const current = accounts.find((option) => option.id === record.accountId)
  return (
    <FinanceSelectField
      cell={cell}
      emptyLabel={texts.noAccount}
      label={
        current
          ? texts.accountWithType
              .replace('{account}', label)
              .replace(
                '{type}',
                texts.accountTypes[financeAccountTypeOf(current.type)],
              )
          : label
      }
      onChange={
        record.canEdit
          ? (value) =>
              report({ field: 'accountId', id: record.id, type: 'edit', value })
          : undefined
      }
      options={financeAccountOptions(
        financeAccountsFor(
          accounts,
          [financeKindDirection[record.kind]],
          record.accountId,
        ),
        texts,
      )}
      value={record.accountId}
    />
  )
}

function CategoryCell(cell: EntryCell) {
  const { labels, options, record, report, texts } = cell
  const direction =
    financeCategoryDirectionOf[financeKindDirection[record.kind]]
  return (
    <FinanceSelectField
      cell={cell}
      emptyLabel={texts.noCategory}
      label={labels.columns.category}
      onChange={
        record.canEdit && direction
          ? (value) =>
              report({
                field: 'categoryId',
                id: record.id,
                type: 'edit',
                value,
              })
          : undefined
      }
      options={options.categories.filter(
        (category) =>
          category.id === record.categoryId ||
          !category.direction ||
          category.direction === direction,
      )}
      value={record.categoryId}
    />
  )
}

type StatementCell = CollectionCellProps<
  typeof financeStatementDefinition,
  FinancePartsOptions
>

function StatementCategoryCell(cell: StatementCell) {
  const { labels, options, record, report, texts } = cell
  const direction =
    financeCategoryDirectionOf[financeSignDirection(record.amountCents)]
  return (
    <FinanceSelectField
      cell={cell}
      emptyLabel={texts.noCategory}
      label={labels.columns.category}
      onChange={
        record.canEdit && direction
          ? (value) =>
              report({
                field: 'categoryId',
                id: record.id,
                type: 'edit',
                value,
              })
          : undefined
      }
      options={options.categories.filter(
        (category) =>
          category.id === record.categoryId ||
          !category.direction ||
          category.direction === direction,
      )}
      value={record.categoryId}
    />
  )
}

export const financeEntriesParts = defineCollectionParts<
  typeof financeEntriesDefinition,
  FinancePartsOptions
>(financeEntriesDefinition, {
  cells: {
    title: FinanceTitleCell,
    kind: ({ labels, record }) => (
      <DataSelect
        ariaLabel={labels.columns.kind}
        options={kindOptions}
        value={record.kind}
        variant="plain"
      />
    ),
    feeType: ({ labels, record }) =>
      record.feeType ? (
        <DataSelect
          ariaLabel={labels.columns.feeType}
          options={financeFeeTypes.map((value) => ({
            label: labels.options.feeType[value],
            value,
          }))}
          value={record.feeType}
          variant="plain"
        />
      ) : null,
    client: (cell) => (
      <FinanceCatalogField
        cell={cell}
        label={cell.labels.columns.client}
        options={cell.catalogs.clients ?? []}
        value={cell.record.clientId}
      />
    ),
    case: (cell) => (
      <FinanceCatalogField
        cell={cell}
        label={cell.labels.columns.case}
        options={cell.catalogs.cases ?? []}
        value={cell.record.caseId}
      />
    ),
    owner: ({ catalogs, labels, record, report, texts }) => (
      <FinanceOwnerField
        label={labels.columns.owner}
        onChange={
          record.canEdit
            ? (value) =>
                report({ field: 'ownerId', id: record.id, type: 'edit', value })
            : undefined
        }
        owners={catalogs.owners ?? []}
        placeholder={texts.unassigned}
        value={record.ownerId}
      />
    ),
    account: AccountCell,
    category: CategoryCell,
    due: (cell) => {
      const { labels, record, report } = cell
      return (
        <FinanceDueField
          cell={cell}
          label={labels.columns.due}
          onChange={
            (record.canEditDue ?? record.canEdit)
              ? (value) =>
                  report({ field: 'dueOn', id: record.id, type: 'edit', value })
              : undefined
          }
          overdue={record.situation === 'overdue'}
          value={record.dueOn}
        />
      )
    },
    amount: (cell) => {
      const { labels, record, report } = cell
      return (
        <FinanceAmountField
          cell={cell}
          cents={record.amountCents}
          direction={financeKindDirection[record.kind]}
          label={labels.columns.amount}
          named
          onCommit={
            (record.canEditAmount ?? record.canEdit)
              ? (value) =>
                  report({
                    field: 'amountCents',
                    id: record.id,
                    type: 'edit',
                    value,
                  })
              : undefined
          }
        />
      )
    },
    situation: ({ labels, record, report }) => (
      <FinanceStageField
        label={labels.columns.situation}
        onChange={
          (record.canEditStatus ?? record.canEdit)
            ? (stage) => {
                const value = financeSituations.find((item) => item === stage)
                if (value)
                  report({
                    field: 'situation',
                    id: record.id,
                    type: 'edit',
                    value,
                  })
              }
            : undefined
        }
        options={entryStageOptions.filter(
          (stage) =>
            stage.id === record.situation ||
            (stage.id !== 'overdue' &&
              !(record.situation === 'overdue' && stage.id === 'open')),
        )}
        value={record.situation}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})

const providerCharges: readonly FinanceChargeStatus[] = [
  'amount_mismatch',
  'paid_after_cancel',
]

const chargeStageOptions = financeStageOptions(
  financeChargeStatuses,
  chargeStatuses,
  financeChargeAppearance,
)

export const financeReceivablesParts = defineCollectionParts<
  typeof financeReceivablesDefinition,
  FinancePartsOptions
>(financeReceivablesDefinition, {
  cells: {
    title: FinanceTitleCell,
    service: ({ record }) => <FinanceTextField value={record.service} />,
    installment: ({ record, texts }) => (
      <FinanceTextField
        value={
          record.installment &&
          texts.installmentOf
            .replace('{number}', String(record.installment.number))
            .replace('{count}', String(record.installment.count))
        }
      />
    ),
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        label={cell.labels.columns.amount}
      />
    ),
    due: ({ record }) => <FinanceToneTextField value={record.due} />,
    lastContact: ({ record }) => (
      <FinanceTextField value={record.lastContact} />
    ),
    charge: ({ labels, locale, record, report, texts }) => {
      if (!record.charge && !record.chargeFailedOn)
        return <span className="text-muted-foreground">{texts.noCharge}</span>
      return (
        <span className="flex min-w-0 flex-wrap items-center gap-2">
          <FinanceStageField
            label={labels.columns.charge}
            onChange={
              record.canEditStatus
                ? (stage) => {
                    const value = financeChargeStatuses.find(
                      (item) => item === stage,
                    )
                    if (value)
                      report({
                        field: 'charge',
                        id: record.id,
                        type: 'edit',
                        value,
                      })
                  }
                : undefined
            }
            options={chargeStageOptions.filter(
              (stage) =>
                !providerCharges.some((charge) => charge === stage.id) ||
                stage.id === record.charge,
            )}
            value={record.charge}
          />
          {record.chargeFailedOn ? (
            <span
              className="text-destructive-foreground"
              data-slot="finance-charge-failed"
            >
              {texts.chargeFailed.replace(
                '{day}',
                formatFinanceDay(record.chargeFailedOn, locale),
              )}
            </span>
          ) : null}
        </span>
      )
    },
  },
  icons: financeIcons,
  slots: {
    beforeRecords: FinanceTruncatedNotice,
    toolbarEnd: FinanceExportButton,
  },
  options: financeDefaultOptions,
})

const paymentStageOptions = financeStageOptions(
  financePaymentStatuses,
  paymentStatuses,
  financePaymentStatusAppearance,
)

export const financePaymentsParts = defineCollectionParts<
  typeof financePaymentsDefinition,
  FinancePartsOptions
>(financePaymentsDefinition, {
  cells: {
    id: ({ record }) => <FinanceTextField value={record.id} />,
    title: FinanceTitleCell,
    client: ({ record }) => <FinanceTextField value={record.client} />,
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        label={cell.labels.columns.amount}
      />
    ),
    status: ({ labels, record, report }) => (
      <FinanceStageField
        label={labels.columns.status}
        onChange={
          record.canEditStatus
            ? (stage) => {
                const value = financePaymentStatuses.find(
                  (item) => item === stage,
                )
                if (value)
                  report({
                    field: 'status',
                    id: record.id,
                    type: 'edit',
                    value,
                  })
              }
            : undefined
        }
        options={paymentStageOptions.filter(
          (stage) => stage.id !== 'failed' || record.status === 'failed',
        )}
        value={record.status}
      />
    ),
    method: ({ labels, record }) => {
      const Icon = financePaymentMethodIcons[record.method]
      if (!Icon) return null
      return (
        <span className="flex min-w-0 items-center gap-2">
          <Icon aria-hidden="true" className="size-4 shrink-0" />
          <span className="truncate">
            {labels.options.method[record.method]}
            {record.method === 'card' && record.lastFour
              ? ` •••• ${record.lastFour}`
              : ''}
          </span>
        </span>
      )
    },
    date: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.date}
        value={cell.record.occurredAt}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})

export const financeStatementParts = defineCollectionParts<
  typeof financeStatementDefinition,
  FinancePartsOptions
>(financeStatementDefinition, {
  cells: {
    title: FinanceTitleCell,
    day: (cell) => (
      <FinanceDateField
        cell={cell}
        label={cell.labels.columns.day}
        value={cell.record.day}
      />
    ),
    kind: ({ record, texts }) => {
      if (record.kind === 'settlement' && record.amountCents !== 0)
        return (
          <FinanceTextField
            value={record.amountCents > 0 ? texts.inflow : texts.outflow}
          />
        )
      return <FinanceTextField value={texts.statementKinds[record.kind]} />
    },
    counterpartAccount: ({ record, texts }) => (
      <FinanceAccountText
        label={record.counterpartAccount}
        texts={texts}
        type={record.counterpartAccountType}
      />
    ),
    category: StatementCategoryCell,
    reason: ({ record }) => <FinanceTextField value={record.reason} />,
    amount: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.amountCents}
        direction={
          cell.record.kind === 'opening'
            ? 'none'
            : financeSignDirection(cell.record.amountCents)
        }
        label={cell.labels.columns.amount}
        named
      />
    ),
    balance: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.balanceCents}
        label={cell.labels.columns.balance}
      />
    ),
  },
  icons: financeIcons,
  slots: {
    beforeRecords: FinanceExportErrorNotice,
    toolbarEnd: FinanceExportButton,
  },
  options: financeDefaultOptions,
})

export const financeClientMoneyParts = defineCollectionParts<
  typeof financeClientMoneyDefinition,
  FinancePartsOptions
>(financeClientMoneyDefinition, {
  cells: {
    title: FinanceTitleCell,
    balance: (cell) => (
      <FinanceAmountField
        cell={cell}
        cents={cell.record.balanceCents}
        label={cell.labels.columns.balance}
      />
    ),
  },
  icons: financeIcons,
  slots: { toolbarEnd: FinanceExportButton },
  options: financeDefaultOptions,
})

/** The parts map of each context in `financeViews`. */
export const financeParts = {
  clientMoney: financeClientMoneyParts,
  entries: financeEntriesParts,
  payments: financePaymentsParts,
  receivables: financeReceivablesParts,
  statement: financeStatementParts,
} as const
