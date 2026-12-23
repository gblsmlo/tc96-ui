import { Link } from '@tanstack/react-router'
import { Text } from '@tc96/ui/web'
import { formatCents, formatDay, formatMonth } from '../../domain/format.ts'
import type { Closing } from '../../domain/types.ts'
import { Block } from './block.tsx'

export function HistorySection({ closed }: Readonly<{ closed: Closing[] }>) {
  return (
    <Block title="Meses fechados">
      {closed.length ? (
        <ul aria-label="Meses fechados" className="divide-y">
          {closed.map(({ closedOn, month, summary: { surplusCents } }) => (
            <li
              className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 first:pt-0 last:pb-0"
              key={month}
            >
              <div className="grid gap-0.5">
                <Link
                  className="rounded-sm font-medium text-sm underline-offset-4 hover:underline"
                  search={{ month }}
                  to="/closing"
                >
                  {formatMonth(month)}
                </Link>
                <Text foreground="muted" size="xs">
                  Fechado em {formatDay(closedOn)}
                </Text>
              </div>
              <Text className="tabular-nums" size="sm">
                {surplusCents < 0 ? 'Falta' : 'Sobra'}{' '}
                {formatCents(Math.abs(surplusCents))}
              </Text>
            </li>
          ))}
        </ul>
      ) : (
        <Text foreground="muted" render={<p />} size="sm">
          Nenhum mês fechado ainda.
        </Text>
      )}
    </Block>
  )
}
