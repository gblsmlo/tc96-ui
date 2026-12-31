import type { CollectionResource } from '../../shared/collection-resource.ts'
import {
  householdCardInvoiceId,
  householdCardPurchases,
  type StoredCardPurchase,
} from './finance-9-invoice.ts'
import { finance9Definition } from '@tc96/blocks/data/finance/finance-9'
import { withTexts } from '@tc96/core/texts'
import { finance9Texts } from '@tc96/locales/pt-BR/blocks/data/finance'

/** The purchases of the card of the house; the screen asks for one invoice in `params.invoice`. */
export const cardInvoiceResource: CollectionResource<StoredCardPurchase> = {
  definition: withTexts(finance9Definition, finance9Texts),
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
