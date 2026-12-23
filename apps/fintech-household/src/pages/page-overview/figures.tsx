import { Gauge, Grid, MetricWidget, Text } from '@tc96/ui/web'
import type { Overview } from '../../api/overview.ts'
import { formatCents, formatShortDay } from '../../domain/format.ts'
import { money, toUnits } from './units.ts'

export function Figures({ overview }: Readonly<{ overview: Overview }>) {
  const {
    balanceCents,
    expectedBalanceCents,
    expectedOn,
    openInvoicesCents,
    plannedCents,
    spentCents,
    waiting,
  } = overview
  const over = plannedCents > 0 && spentCents > plannedCents

  return (
    <Grid className="grid-cols-1 md:grid-cols-3" gap="4">
      <MetricWidget
        format={money}
        label="Saldo total"
        value={toUnits(balanceCents)}
      >
        <Text className="tabular-nums" foreground="muted" size="sm">
          Previsto em {formatShortDay(expectedOn)}:{' '}
          {formatCents(expectedBalanceCents)}
        </Text>
      </MetricWidget>
      <MetricWidget
        format={money}
        label="Fatura aberta dos cartões"
        value={toUnits(openInvoicesCents)}
      >
        <Text className="tabular-nums" foreground="muted" size="sm">
          {waiting
            ? `Mais ${formatCents(waiting.amountCents)} fechado, a pagar até ${formatShortDay(waiting.dueOn)}`
            : 'Nenhuma fatura fechada a pagar'}
        </Text>
      </MetricWidget>
      <MetricWidget
        format={money}
        label="Gasto do mês"
        value={toUnits(spentCents)}
      >
        {plannedCents > 0 ? (
          <div className="grid gap-2">
            <Gauge
              aria-label="Gasto do mês sobre o planejado"
              max={plannedCents}
              tone={over ? 'destructive' : 'primary'}
              value={Math.min(spentCents, plannedCents)}
            />
            <Text className="tabular-nums" foreground="muted" size="sm">
              {over
                ? `Passou ${formatCents(spentCents - plannedCents)} do planejado de ${formatCents(plannedCents)}`
                : `de ${formatCents(plannedCents)} planejados`}
            </Text>
          </div>
        ) : (
          <Text foreground="muted" size="sm">
            Sem orçamento neste mês
          </Text>
        )}
      </MetricWidget>
    </Grid>
  )
}
