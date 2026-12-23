import { ArchiveIcon, PencilSimpleIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
  Gauge,
  Text,
} from '@tc96/ui/web'
import { useId } from 'react'
import type { CardOverview } from '../../api/cards.ts'
import {
  formatCents,
  formatMonth,
  formatShortDay,
} from '../../domain/format.ts'
import type { Invoice } from '../../domain/types.ts'

function Due({ invoice }: Readonly<{ invoice: Invoice }>) {
  const overdue = invoice.status === 'overdue'
  const month = formatMonth(invoice.month).toLowerCase()

  return (
    <div className="grid gap-0.5">
      <Text foreground="muted" render={<p />} size="sm">
        A pagar da fatura de {month}
      </Text>
      <Text
        className="tabular-nums"
        render={<p />}
        size="2xl"
        weight="semibold"
      >
        {formatCents(invoice.remainingCents)}
      </Text>
      <Text
        foreground={overdue ? 'destructive' : 'base'}
        render={<p />}
        size="sm"
        weight="medium"
      >
        {overdue
          ? `Vencida em ${formatShortDay(invoice.dueOn)}`
          : `Vence em ${formatShortDay(invoice.dueOn)}`}
        {invoice.status === 'partial' ? ' · Paga em parte' : null}
      </Text>
    </div>
  )
}

interface CardTileProps {
  canWrite: boolean
  onArchive: () => void
  onEdit: () => void
  overview: CardOverview
}

export function CardTile({
  canWrite,
  onArchive,
  onEdit,
  overview: { availableCents, card, current, unpaid },
}: Readonly<CardTileProps>) {
  const titleId = useId()
  const usedCents = card.limitCents - availableCents

  return (
    <Card render={<article aria-labelledby={titleId} />}>
      <CardHeader>
        <CardTitle render={<h2 id={titleId} />}>{card.name}</CardTitle>
        <CardDescription>
          {card.brand} · final {card.lastFour}
        </CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-1 flex-col gap-5">
        {unpaid.map((invoice) => (
          <Due invoice={invoice} key={invoice.month} />
        ))}
        <div className="grid gap-0.5">
          <Text foreground="muted" render={<p />} size="sm">
            Fatura aberta
          </Text>
          <Text
            className="tabular-nums"
            render={<p />}
            size={unpaid.length > 0 ? 'lg' : '2xl'}
            weight="semibold"
          >
            {formatCents(current.totalCents)}
          </Text>
          <Text foreground="muted" render={<p />} size="sm">
            Fecha em {formatShortDay(current.closesOn)}
          </Text>
        </div>
        <div className="mt-auto grid gap-2">
          <Gauge
            aria-label={`Limite usado do cartão ${card.name}`}
            max={card.limitCents}
            value={Math.min(usedCents, card.limitCents)}
          />
          <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
            <Text className="tabular-nums" render={<p />} size="sm">
              Disponível {formatCents(availableCents)}
            </Text>
            <Text
              className="tabular-nums"
              foreground="muted"
              render={<p />}
              size="sm"
            >
              Usado {formatCents(usedCents)} de {formatCents(card.limitCents)}
            </Text>
          </div>
        </div>
      </CardPanel>
      <CardFooter className="gap-2">
        <Button
          className="me-auto"
          render={
            <Link params={{ cardId: card.id }} to="/cards/$cardId">
              Ver faturas
            </Link>
          }
          size="sm"
          variant="outline"
        />
        {canWrite ? (
          <>
            <Button
              aria-label={`Editar ${card.name}`}
              onClick={onEdit}
              size="icon-sm"
              variant="ghost"
            >
              <PencilSimpleIcon aria-hidden="true" />
            </Button>
            <Button
              aria-label={`Arquivar ${card.name}`}
              onClick={onArchive}
              size="icon-sm"
              variant="ghost"
            >
              <ArchiveIcon aria-hidden="true" />
            </Button>
          </>
        ) : null}
      </CardFooter>
    </Card>
  )
}
