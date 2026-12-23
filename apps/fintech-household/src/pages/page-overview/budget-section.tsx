import { Link } from '@tanstack/react-router'
import { BudgetWidget, Button, Text } from '@tc96/ui/web'
import type { OverviewBudgetLine } from '../../api/overview.ts'
import type { BudgetStatus, Month } from '../../domain/types.ts'
import { Section } from './section.tsx'
import { money, toUnits } from './units.ts'

const statusSuffix: Record<BudgetStatus, string> = {
  ok: '',
  over: ' · Estourado',
  warning: ' · Perto do limite',
}

const barColor: Record<BudgetStatus, string> = {
  ok: 'var(--primary)',
  over: 'var(--destructive)',
  warning: 'var(--warning)',
}

interface BudgetSectionProps {
  lines: OverviewBudgetLine[]
  month: Month
}

export function BudgetSection({ lines, month }: Readonly<BudgetSectionProps>) {
  const link = {
    label: 'Ver orçamento',
    search: { month },
    to: '/budget',
  } as const

  return lines.length ? (
    <BudgetWidget
      action={
        <Button
          render={
            <Link search={{ month }} to="/budget">
              {link.label}
            </Link>
          }
          size="sm"
          variant="ghost"
        />
      }
      categories={lines.map(
        ({ actualCents, categoryId, name, plannedCents, status }) => ({
          color: barColor[status],
          id: categoryId,
          label: `${name}${statusSuffix[status]}`,
          limit: toUnits(plannedCents),
          spent: toUnits(actualCents),
        }),
      )}
      format={money}
      limitLabel="Planejado nelas:"
      locale="pt-BR"
      spentLabel="Gasto nas categorias mais perto do limite"
      title={<h2>Orçamento</h2>}
    />
  ) : (
    <Section link={link} title="Orçamento">
      <Text foreground="muted" render={<p />} size="sm">
        Nenhum orçamento planejado para este mês.
      </Text>
    </Section>
  )
}
