import type { AccountBalance } from '@tc96/blocks/data/finance/finance-7'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { accountTotalsOf, householdAccounts } from './finance-7-accounts.ts'
import { finance7DefinitionPtBr } from './finance-7-definition-texts.ts'

export const accountBalancesResource: CollectionResource<AccountBalance> = {
  definition: finance7DefinitionPtBr,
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
