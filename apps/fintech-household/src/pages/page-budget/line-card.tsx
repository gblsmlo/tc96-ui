import { PencilSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardPanel,
  CardTitle,
  Gauge,
  Text,
} from '@tc96/ui/web'
import { type ReactNode, useId } from 'react'
import type { BudgetEntry } from '../../api/budget.ts'
import { formatCents } from '../../domain/format.ts'
import type { Month } from '../../domain/types.ts'

const statuses = {
  ok: { label: 'Dentro do previsto', tone: 'primary', variant: 'success' },
  over: { label: 'Estourado', tone: 'destructive', variant: 'error' },
  warning: { label: 'Perto do limite', tone: 'warning', variant: 'warning' },
} as const

/** Passing what was planned is good news for an income, so it has other words. */
const standingOf = ({
  actualCents,
  direction,
  plannedCents,
  status,
}: BudgetEntry) => {
  if (direction === 'expense') return statuses[status]
  return actualCents >= plannedCents
    ? ({ label: 'Recebido', tone: 'success', variant: 'success' } as const)
    : ({ label: 'A receber', tone: 'primary', variant: 'outline' } as const)
}

function Row({
  children,
  label,
}: Readonly<{ children: ReactNode; label: string }>) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <Text foreground="muted" render={<dt />} size="sm">
        {label}
      </Text>
      <Text className="text-end tabular-nums" render={<dd />} size="sm">
        {children}
      </Text>
    </div>
  )
}

interface LineCardProps {
  line: BudgetEntry
  month: Month
  /** Absent when the person only reads or the month is closed. */
  onEdit?: () => void
  onRemove?: () => void
}

export function LineCard({
  line,
  month,
  onEdit,
  onRemove,
}: Readonly<LineCardProps>) {
  const titleId = useId()
  const { actualCents, expectedCents, name, plannedCents, remainingCents } =
    line
  const { label, tone, variant } = standingOf(line)
  const passed = remainingCents < 0

  return (
    <Card render={<article aria-labelledby={titleId} />}>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="min-w-0 text-base" render={<h3 id={titleId} />}>
            {name}
          </CardTitle>
          {onEdit && onRemove ? (
            <div className="-my-1 flex shrink-0 gap-1">
              <Button
                aria-label={`Editar ${name}`}
                onClick={onEdit}
                size="icon-sm"
                variant="ghost"
              >
                <PencilSimpleIcon aria-hidden="true" />
              </Button>
              <Button
                aria-label={`Remover ${name}`}
                onClick={onRemove}
                size="icon-sm"
                variant="ghost"
              >
                <TrashIcon aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>
        <Badge className="justify-self-start" variant={variant}>
          {label}
        </Badge>
      </CardHeader>
      <CardPanel className="flex flex-1 flex-col gap-3">
        <div className="flex items-center gap-3">
          <Gauge
            aria-label={`Orçamento de ${name}`}
            className="flex-1"
            max={plannedCents || 1}
            tone={tone}
            value={plannedCents ? actualCents : Math.min(actualCents, 1)}
          />
          {plannedCents ? (
            <Text className="tabular-nums" size="sm" weight="medium">
              {Math.floor((actualCents * 100) / plannedCents)}%
            </Text>
          ) : null}
        </div>
        <dl className="grid gap-1">
          <Row label="Previsto">{formatCents(plannedCents)}</Row>
          <Row label="Realizado">
            <Link
              className="underline underline-offset-4"
              search={{ month }}
              to="/transactions"
            >
              {formatCents(actualCents)}
              <span className="sr-only"> em {name}, ver transações do mês</span>
            </Link>
          </Row>
          <Row label={passed ? 'Passou' : 'Falta'}>
            {formatCents(Math.abs(remainingCents))}
          </Row>
        </dl>
        {expectedCents > 0 ? (
          <Text
            className="tabular-nums"
            foreground="muted"
            render={<p />}
            size="sm"
          >
            + {formatCents(expectedCents)} previstos
          </Text>
        ) : null}
      </CardPanel>
    </Card>
  )
}
