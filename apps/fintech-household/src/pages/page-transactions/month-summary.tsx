import { Text } from '@tc96/ui/web'
import { formatCents } from '../../domain/format.ts'
import type { MonthSummary } from '../../domain/types.ts'

export function MonthSummaryLine({
  summary,
}: Readonly<{ summary: MonthSummary }>) {
  const items = [
    ['Receitas', summary.incomeCents],
    ['Despesas', summary.expenseCents],
    ['Sobra', summary.surplusCents],
  ] as const

  return (
    <dl aria-label="Resumo do mês" className="flex flex-wrap gap-x-6 gap-y-2">
      {items.map(([label, cents]) => (
        <div key={label}>
          <Text foreground="muted" render={<dt />} size="xs">
            {label}
          </Text>
          <Text
            className="tabular-nums"
            render={<dd />}
            size="sm"
            weight="medium"
          >
            {formatCents(cents)}
          </Text>
        </div>
      ))}
    </dl>
  )
}
