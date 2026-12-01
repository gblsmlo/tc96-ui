import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { FinanceAmountField } from '../finance-fields'
import type {
  FinanceClientBalance,
  FinanceClientMoneyColumnId,
  FinanceClientMoneySort,
  FinanceClientMoneyView,
} from '../types'
import { type FinanceDefinition, financeField } from './definition'

const field = financeField<FinanceClientBalance>

export const financeClientMoneyColumns: readonly FinanceClientMoneyColumnId[] =
  ['title', 'balance']

export const financeClientMoneyDefinition: FinanceDefinition<
  FinanceClientBalance,
  FinanceClientMoneyColumnId,
  FinanceClientMoneyView,
  FinanceClientMoneySort
> = {
  columns: financeClientMoneyColumns,
  context: 'clientMoney',
  defaultVisibleColumns: financeClientMoneyColumns,
  fields: {
    balance: field(
      propertyIcons.balance,
      180,
      (item) => item.balanceCents,
      (item, context, label) => (
        <FinanceAmountField
          cents={item.balanceCents}
          context={context}
          label={label}
        />
      ),
    ),
  },
  labels: (labels) => labels.contexts.clientMoney,
  settingsColumns: ['balance'],
  sorts: ['title', 'balance'],
  views: ['all'],
}
