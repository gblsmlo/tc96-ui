import type { CreditCard } from '@tc96/blocks/data/finance/finance-8'
import type { CollectionResource } from '../../shared/collection-resource.ts'
import { householdCreditCards } from './finance-8-cards.ts'
import { finance8DefinitionPtBr } from './finance-8-definition-texts.ts'

/** A card after its invoice is paid: nothing left to pay, and the limit the invoice took is free again. */
const paid = (card: CreditCard): CreditCard => ({
  ...card,
  canPay: false,
  invoiceState: 'paid',
  usedCents: Math.max(0, card.usedCents - card.invoiceCents),
})

export const creditCardsResource: CollectionResource<CreditCard> = {
  definition: finance8DefinitionPtBr,
  fields: {
    available: ({ limitCents, usedCents }) =>
      Math.max(0, limitCents - usedCents),
    due: 'dueOn',
    holder: 'holderId',
    usage: ({ limitCents, usedCents }) => usedCents / Math.max(limitCents, 1),
  },
  path: '/api/finance/credit-cards',
  records: householdCreditCards,
  reduce: (records, { action, ids, type }) =>
    type === 'run' && action === 'pay'
      ? records.map((card) => (ids?.includes(card.id) ? paid(card) : card))
      : undefined,
}
