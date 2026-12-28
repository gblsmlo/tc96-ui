import {
  Finance9,
  type Finance9Props,
} from '@tc96/blocks/data/finance/finance-9'
import { type ReactNode, useState } from 'react'
import type { CollectionScreenAction } from '../../shared/collection-resource.ts'
import { CollectionScreen } from '../../shared/collection-screen.tsx'
import { cardInvoiceResource } from './finance-9-api.ts'

/** `Finance9` over the mocked server, with what the page of an app keeps: the invoice on screen, which goes to the server with each request, and the invoices after one is paid. */
export function CardInvoiceScreen({
  invoiceId: firstInvoiceId = null,
  invoices: firstInvoices = [],
  onAction,
  ...props
}: Finance9Props): ReactNode {
  const [invoiceId, setInvoiceId] = useState(firstInvoiceId)
  const [invoices, setInvoices] = useState(firstInvoices)
  return (
    <CollectionScreen
      {...props}
      block={Finance9}
      invoiceId={invoiceId}
      invoices={invoices}
      onAction={(action: CollectionScreenAction) => {
        const { event, payload } = action
        if (event === 'invoice') setInvoiceId(String(payload))
        if (event === 'pay')
          setInvoices((shown) =>
            shown.map((invoice) =>
              invoice.id === payload
                ? { ...invoice, canPay: false, state: 'paid' }
                : invoice,
            ),
          )
        ;(onAction as ((sent: CollectionScreenAction) => void) | undefined)?.(
          action,
        )
      }}
      params={invoiceId === null ? undefined : { invoice: invoiceId }}
      resource={cardInvoiceResource}
    />
  )
}
