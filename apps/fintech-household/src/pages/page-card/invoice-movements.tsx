import {
  Badge,
  Card,
  CardHeader,
  CardPanel,
  CardTitle,
  Text,
} from '@tc96/ui/web'
import { useId } from 'react'
import type { CardStatement } from '../../api/cards.ts'
import { formatCents, formatDay, formatShortDay } from '../../domain/format.ts'
import type { Invoice, Person, Transaction } from '../../domain/types.ts'

interface PurchasesProps {
  catalogs: Pick<CardStatement, 'categories' | 'tags'>
  invoice: Invoice
  people: readonly Pick<Person, 'id' | 'name'>[]
}

function Purchase({
  catalogs: { categories, tags },
  people,
  purchase,
}: Readonly<Omit<PurchasesProps, 'invoice'> & { purchase: Transaction }>) {
  const { amountCents, categoryId, installment, paidById, tagIds } = purchase
  const details = [
    categories.find(({ id }) => id === categoryId)?.name ?? 'Sem categoria',
    ...tags.filter(({ id }) => tagIds.includes(id)).map(({ name }) => name),
    ...people
      .filter(({ id }) => id === paidById)
      .map(({ name }) => `Comprado por ${name}`),
  ]

  return (
    <li className="flex items-start justify-between gap-3 py-2">
      <div className="grid min-w-0 gap-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <Text size="sm" weight="medium">
            {purchase.title}
          </Text>
          {installment ? (
            <Badge variant="outline">
              <span className="sr-only">Parcela </span>
              {installment.number}/{installment.count}
            </Badge>
          ) : null}
        </div>
        <Text foreground="muted" size="xs">
          {details.join(' · ')}
        </Text>
      </div>
      <Text className="shrink-0 tabular-nums" size="sm" weight="medium">
        {formatCents(amountCents)}
      </Text>
    </li>
  )
}

export function Purchases({
  catalogs,
  invoice: { purchases },
  people,
}: Readonly<PurchasesProps>) {
  const titleId = useId()
  const days = [...new Set(purchases.map(({ date }) => date))].sort().reverse()

  return (
    <Card render={<section aria-labelledby={titleId} />}>
      <CardHeader>
        <CardTitle className="text-base" render={<h2 id={titleId} />}>
          Compras
        </CardTitle>
      </CardHeader>
      <CardPanel className="grid gap-4">
        {days.length === 0 ? (
          <Text foreground="muted" render={<p />} size="sm">
            Nenhuma compra nesta fatura.
          </Text>
        ) : (
          days.map((day) => (
            <div className="grid gap-1" key={day}>
              <Text
                foreground="muted"
                render={<h3 />}
                size="xs"
                weight="medium"
              >
                {formatShortDay(day)}
              </Text>
              <ul className="divide-y divide-border">
                {purchases
                  .filter(({ date }) => date === day)
                  .map((purchase) => (
                    <Purchase
                      catalogs={catalogs}
                      key={purchase.id}
                      people={people}
                      purchase={purchase}
                    />
                  ))}
              </ul>
            </div>
          ))
        )}
      </CardPanel>
    </Card>
  )
}

export function Payments({
  accounts,
  invoice: { payments },
}: Readonly<Pick<CardStatement, 'accounts'> & { invoice: Invoice }>) {
  const titleId = useId()

  return (
    <Card render={<section aria-labelledby={titleId} />}>
      <CardHeader>
        <CardTitle className="text-base" render={<h2 id={titleId} />}>
          Pagamentos
        </CardTitle>
      </CardHeader>
      <CardPanel>
        {payments.length === 0 ? (
          <Text foreground="muted" render={<p />} size="sm">
            Nenhum pagamento nesta fatura.
          </Text>
        ) : (
          <ul className="divide-y divide-border">
            {payments.map(({ accountId, amountCents, date, id }) => (
              <li className="flex justify-between gap-3 py-2" key={id}>
                <div className="grid min-w-0 gap-0.5">
                  <Text className="tabular-nums" size="sm" weight="medium">
                    {formatDay(date)}
                  </Text>
                  <Text foreground="muted" size="xs">
                    {accounts.find((account) => account.id === accountId)?.name}
                  </Text>
                </div>
                <Text className="shrink-0 tabular-nums" size="sm">
                  {formatCents(amountCents)}
                </Text>
              </li>
            ))}
          </ul>
        )}
      </CardPanel>
    </Card>
  )
}
