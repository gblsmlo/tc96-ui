import type { CollectionResource } from '../../shared/collection-resource.ts'
import { finance9DefinitionPtBr } from './finance-9-definition-texts.ts'
import {
  householdCardInvoiceId,
  householdCardPurchases,
  type StoredCardPurchase,
} from './finance-9-invoice.ts'

/** The purchases of the card of the house; the screen asks for one invoice in `params.invoice`. */
export const cardInvoiceResource: CollectionResource<StoredCardPurchase> = {
  definition: finance9DefinitionPtBr,
  fields: {
    amount: 'amountCents',
    buyer: 'buyerId',
    category: 'categoryId',
    scope: ({ shared }) => (shared ? 'house' : 'private'),
  },
  inView: ({ invoiceId }, { params }) =>
    invoiceId === (params?.invoice ?? householdCardInvoiceId),
  path: '/api/finance/card-invoice',
  records: householdCardPurchases,
  reduce: (records, { action, ids, type }) =>
    type === 'run' && action === 'dispute'
      ? records.map((purchase) =>
          ids?.includes(purchase.id)
            ? { ...purchase, canDispute: false, disputed: true }
            : purchase,
        )
      : undefined,
}
