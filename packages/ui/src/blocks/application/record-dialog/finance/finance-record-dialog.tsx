import { FinanceRecordAlvaras } from './finance-record-alvaras'
import { FinanceRecordCaseExpenses } from './finance-record-case-expenses'
import { FinanceRecordClientMoney } from './finance-record-client-money'
import { FinanceRecordEntries } from './finance-record-entries'
import { FinanceRecordPayments } from './finance-record-payments'
import { FinanceRecordStatementAdjustments } from './finance-record-statement-adjustments'
import type { FinanceRecordDialogProps } from './types'

/** The finance create and edit dialog, built on `RecordDialog`. `category` and `context` pick the form: entries, case expenses, alvarás and client money for lawtech, payments and statement adjustments for fintech, entries, payments and statement adjustments for saas. Passing `values` turns it into the edit dialog. It never saves or fetches: `onSave` receives the values. */
export function FinanceRecordDialog(props: Readonly<FinanceRecordDialogProps>) {
  switch (props.context) {
    case 'alvaras':
      return <FinanceRecordAlvaras {...props} />
    case 'caseExpenses':
      return <FinanceRecordCaseExpenses {...props} />
    case 'clientMoney':
      return <FinanceRecordClientMoney {...props} />
    case 'entries':
      return <FinanceRecordEntries {...props} />
    case 'payments':
      return <FinanceRecordPayments {...props} />
    case 'statementAdjustments':
      return <FinanceRecordStatementAdjustments {...props} />
  }
}
