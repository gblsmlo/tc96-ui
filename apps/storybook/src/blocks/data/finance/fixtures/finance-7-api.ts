import type { AccountBalance } from '@tc96/blocks/data/finance/finance-7'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { accountTotalsOf, householdAccounts } from './finance-7-accounts.ts'
import { finance7Definition } from '@tc96/blocks/data/finance/finance-7'
import { withTexts } from '@tc96/core/texts'
import { finance7Texts } from '@tc96/locales/pt-BR/blocks/data/finance'

export const accountBalancesResource: CollectionResource<AccountBalance> = {
  definition: withTexts(finance7Definition, finance7Texts),
  fields: {
    balance: 'balanceCents',
    expected: 'expectedBalanceCents',
    lastMovement: 'lastMovementOn',
  },
  groups: { type: ['bank', 'cash', 'credit_card', 'other'] },
  path: '/api/finance/account-balances',
  propsOf: (_stored, found) => ({ totals: accountTotalsOf(found) }),
  records: householdAccounts,
}
