import { defineCollectionParts } from '@tc96/patterns/collection/parts'
import {
  financeChargeAppearance,
  financeDefaultOptions,
  financeIcons,
  financeStageOptions,
} from '../shared/finance-appearance'
import {
  FinanceAmountField,
  FinanceStageField,
  FinanceTextField,
  FinanceTitleCell,
  FinanceToneTextField,
} from '../shared/finance-fields'
import { financeLabels } from '../shared/finance-labels'
import {
  financeChargeStatuses,
  formatFinanceDay,
} from '../shared/finance-options'
import {
  FinanceExportButton,
  FinanceTruncatedNotice,
} from '../shared/finance-slots'
import type { FinanceChargeStatus, FinancePartsOptions } from '../shared/types'
import { finance2Definition } from './finance-2-definition'

const { chargeStatuses } = financeLabels

const providerCharges: readonly FinanceChargeStatus[] = [
  'amount_mismatch',
  'paid_after_cancel',
]

const chargeStageOptions = financeStageOptions(
  financeChargeStatuses,
  chargeStatuses,
  financeChargeAppearance,
)

export const finance2Parts = defineCollectionParts<
  typeof finance2Definition,
  FinancePartsOptions
>(finance2Definition, {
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
