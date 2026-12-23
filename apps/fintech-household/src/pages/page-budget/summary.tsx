import { Card, CardPanel, Grid, Text } from '@tc96/ui/web'
import { useId } from 'react'
import type { BudgetTotals } from '../../api/budget.ts'
import { formatCents } from '../../domain/format.ts'

function Figure({
  detail,
  label,
  value,
}: Readonly<{ detail?: string; label: string; value: string }>) {
  const labelId = useId()

  return (
    <Card render={<div aria-labelledby={labelId} role="group" />}>
      <CardPanel className="grid content-start gap-1">
        <Text foreground="muted" id={labelId} render={<p />} size="sm">
          {label}
        </Text>
        <Text
          className="tabular-nums"
          render={<p />}
          size="2xl"
          weight="semibold"
        >
          {value}
        </Text>
        {detail ? (
          <Text
            className="tabular-nums"
            foreground="muted"
            render={<p />}
            size="sm"
          >
            {detail}
          </Text>
        ) : null}
      </CardPanel>
    </Card>
  )
}

export function Summary({ totals }: Readonly<{ totals: BudgetTotals }>) {
  const { remainingExpenseCents } = totals

  return (
    <section aria-label="Resumo do mês">
      <Grid className="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4" gap="4">
        <Figure
          label="Despesas previstas"
          value={formatCents(totals.plannedExpenseCents)}
        />
        <Figure
          label="Despesas realizadas"
          value={formatCents(totals.actualExpenseCents)}
        />
        <Figure
          label={remainingExpenseCents < 0 ? 'Passou' : 'Falta'}
          value={formatCents(Math.abs(remainingExpenseCents))}
        />
        <Figure
          detail={`Previsto ${formatCents(totals.plannedIncomeCents)}`}
          label="Receitas realizadas"
          value={formatCents(totals.actualIncomeCents)}
        />
      </Grid>
    </section>
  )
}
