import { Text } from '@tc96/ui/web'
import type { ClosingDetail } from '../../api/closing.ts'
import { formatCents } from '../../domain/format.ts'
import { Block } from './block.tsx'

function Figure({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="grid gap-0.5">
      <Text foreground="muted" render={<dt />} size="sm">
        {label}
      </Text>
      <Text
        className="tabular-nums"
        render={<dd />}
        size="lg"
        weight="semibold"
      >
        {value}
      </Text>
    </div>
  )
}

export function SummarySection({
  detail: { categories, summary },
}: Readonly<{ detail: ClosingDetail }>) {
  const { expenseCents, incomeCents, surplusCents } = summary

  return (
    <Block title="Resumo do mês">
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Figure label="Receitas" value={formatCents(incomeCents)} />
        <Figure label="Despesas" value={formatCents(expenseCents)} />
        <Figure
          label={surplusCents < 0 ? 'Falta' : 'Sobra'}
          value={formatCents(Math.abs(surplusCents))}
        />
      </dl>
      {categories.length ? (
        <div className="grid gap-2">
          <Text render={<h3 />} size="sm" weight="medium">
            Maiores despesas
          </Text>
          <ul aria-label="Maiores despesas" className="grid gap-2">
            {categories.map(
              ({ actualCents, categoryId, name, plannedCents }) => (
                <li
                  className="flex flex-wrap items-baseline justify-between gap-x-4"
                  key={categoryId}
                >
                  <Text size="sm">{name}</Text>
                  <Text className="text-end tabular-nums" size="sm">
                    {formatCents(actualCents)}{' '}
                    <Text foreground="muted" size="xs">
                      {plannedCents === null
                        ? 'sem planejado'
                        : `de ${formatCents(plannedCents)} planejados${actualCents > plannedCents ? ', acima' : ''}`}
                    </Text>
                  </Text>
                </li>
              ),
            )}
          </ul>
        </div>
      ) : null}
    </Block>
  )
}
