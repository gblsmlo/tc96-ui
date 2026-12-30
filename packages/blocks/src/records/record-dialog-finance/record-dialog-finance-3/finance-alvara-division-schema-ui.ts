import { defineRecordProperties } from '@tc96/patterns/properties/core'
import type { FinanceRecordDialogLabels } from '../../shared/record-dialog/finance-labels'

/** The rows of the division, with the texts and the currency of the dialog. */
export const financeAlvaraDivisionSchema = (
  text: FinanceRecordDialogLabels['division'],
  currency: string,
) =>
  defineRecordProperties({
    properties: [
      {
        currency,
        id: 'successFee',
        kind: 'money',
        label: text.successFee,
      },
      {
        allowEmpty: true,
        id: 'reimbursement',
        kind: 'select',
        label: text.reimbursement,
        placeholder: text.noReimbursement,
      },
      {
        currency,
        id: 'sucumbencia',
        kind: 'money',
        label: text.sucumbencia,
      },
      { currency, id: 'remainder', kind: 'money', label: text.remainder },
      { calendarDay: true, id: 'dueOn', kind: 'date', label: text.dueOn },
    ],
  })
