import { Link } from '@tanstack/react-router'
import { Text } from '@tc96/ui/web'
import { useEffect, useRef } from 'react'
import { formatMonth } from '../../domain/format.ts'
import type { Invoice, Month } from '../../domain/types.ts'
import { invoiceStatusLabels } from '../../vocabulary.ts'

interface InvoiceStripProps {
  cardId: string
  chosen: Month
  invoices: readonly Invoice[]
}

export function InvoiceStrip({
  cardId,
  chosen,
  invoices,
}: Readonly<InvoiceStripProps>) {
  const list = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const strip = list.current
    const item = strip?.querySelector<HTMLElement>(`[data-month="${chosen}"]`)
    // Not scrollIntoView, which would also move the page.
    if (strip && item)
      strip.scrollLeft =
        item.offsetLeft - (strip.clientWidth - item.clientWidth) / 2
  }, [chosen])

  return (
    <nav aria-label="Faturas" className="min-w-0">
      <ul className="relative flex gap-2 overflow-x-auto p-1" ref={list}>
        {invoices.map(({ month, status }) => (
          <li className="shrink-0" data-month={month} key={month}>
            <Link
              aria-current={month === chosen ? 'true' : undefined}
              className="grid gap-0.5 rounded-lg border px-3 py-2 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring aria-[current]:border-primary aria-[current]:bg-accent"
              params={{ cardId }}
              replace
              search={{ invoice: month }}
              to="/cards/$cardId"
            >
              <Text size="sm" weight="medium">
                {formatMonth(month)}
              </Text>
              <Text
                foreground={status === 'overdue' ? 'destructive' : 'muted'}
                size="xs"
              >
                {invoiceStatusLabels[status]}
              </Text>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
