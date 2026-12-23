import { getRouteApi, Link } from '@tanstack/react-router'
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Gauge,
  PageFrame,
  ScrollArea,
  Skeleton,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import { formatCents } from '../../domain/format.ts'
import { currentInvoiceOf, unpaidInvoicesOf } from '../../domain/invoices.ts'
import type { Month } from '../../domain/types.ts'
import { useCanWrite, useSession } from '../../shell/session.tsx'
import { Payments, Purchases } from './invoice-movements.tsx'
import { InvoiceStrip } from './invoice-strip.tsx'
import { InvoiceSummary } from './invoice-summary.tsx'
import { PaymentDialog } from './payment-dialog.tsx'
import { useCard } from './use-card.ts'

const route = getRouteApi('/_app/cards/$cardId')

export function PageCard() {
  const { cardId } = route.useParams()
  const { invoice: asked } = route.useSearch()
  const navigate = route.useNavigate()
  const canWrite = useCanWrite()
  const { members, today } = useSession()
  const { notFound, pay, query } = useCard(cardId)
  const [paying, setPaying] = useState<Month | null>(null)
  const statement = query.data
  const invoice = statement
    ? (statement.invoices.find(({ month }) => month === asked) ??
      unpaidInvoicesOf(statement.invoices)[0] ??
      currentInvoiceOf(statement.invoices))
    : undefined
  const paid = statement?.invoices.find(({ month }) => month === paying)

  return (
    <>
      <PageFrame>
        <ScrollArea className="min-h-0 flex-1">
          {statement && invoice ? (
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-1">
              <div className="grid gap-3">
                <div>
                  <Text render={<h2 />} size="lg" weight="semibold">
                    {statement.card.name}
                  </Text>
                  <Text foreground="muted" render={<p />} size="sm">
                    {statement.card.brand} · final {statement.card.lastFour}
                  </Text>
                </div>
                <Gauge
                  aria-label={`Limite usado do cartão ${statement.card.name}`}
                  max={statement.card.limitCents}
                  value={Math.min(
                    statement.card.limitCents - statement.availableCents,
                    statement.card.limitCents,
                  )}
                />
                <Text className="tabular-nums" render={<p />} size="sm">
                  Disponível {formatCents(statement.availableCents)} de{' '}
                  {formatCents(statement.card.limitCents)}
                </Text>
              </div>
              <InvoiceStrip
                cardId={cardId}
                chosen={invoice.month}
                invoices={statement.invoices}
              />
              <div className="grid items-start gap-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
                <div className="grid gap-4">
                  <InvoiceSummary
                    invoice={invoice}
                    onPay={
                      canWrite && invoice.remainingCents > 0
                        ? () => {
                            // Without the param, paying would move the page to another invoice.
                            void navigate({
                              replace: true,
                              search: { invoice: invoice.month },
                            })
                            setPaying(invoice.month)
                          }
                        : undefined
                    }
                  />
                  <Payments accounts={statement.accounts} invoice={invoice} />
                </div>
                <Purchases
                  catalogs={statement}
                  invoice={invoice}
                  people={members}
                />
              </div>
            </div>
          ) : notFound ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Cartão não encontrado</EmptyTitle>
                <EmptyDescription>
                  Este cartão não existe neste workspace ou foi arquivado.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button render={<Link to="/cards">Voltar para cartões</Link>} />
              </EmptyContent>
            </Empty>
          ) : query.isError ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Não foi possível carregar o cartão</EmptyTitle>
                <EmptyDescription>{query.error.message}</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={() => void query.refetch()}>
                  Tentar novamente
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            <output
              aria-busy="true"
              aria-label="Carregando cartão"
              className="mx-auto grid w-full max-w-5xl gap-4 px-1"
            >
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-96 w-full" />
            </output>
          )}
        </ScrollArea>
      </PageFrame>
      {canWrite && statement && paid ? (
        <PaymentDialog
          accounts={statement.accounts}
          card={statement.card}
          invoice={paid}
          key={paid.month}
          onOpenChange={(open) => {
            if (!open) setPaying(null)
          }}
          onPay={(payment) => pay({ ...payment, month: paid.month })}
          open
          today={today}
        />
      ) : null}
    </>
  )
}
