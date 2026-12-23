import {
  Button,
  Card,
  CardHeader,
  CardPanel,
  CardTitle,
  Text,
} from '@tc96/ui/web'
import { useId } from 'react'
import type { UnplannedSpending } from '../../api/budget.ts'
import { formatCents } from '../../domain/format.ts'

interface UnplannedProps {
  /** Absent when the person only reads or the month is closed. */
  onPlan?: (categoryId: string) => void
  spending: readonly UnplannedSpending[]
}

export function Unplanned({ onPlan, spending }: Readonly<UnplannedProps>) {
  const titleId = useId()

  return (
    <Card render={<section aria-labelledby={titleId} />}>
      <CardHeader>
        <CardTitle className="text-base" render={<h2 id={titleId} />}>
          Gastos sem orçamento
        </CardTitle>
      </CardHeader>
      <CardPanel>
        <ul className="divide-y">
          {spending.map(({ actualCents, categoryId, name }) => (
            <li
              className="flex min-h-12 flex-wrap items-center gap-x-4 gap-y-1 py-2"
              key={categoryId ?? 'none'}
            >
              <Text className="min-w-0 flex-1" size="sm">
                {name}
              </Text>
              <Text className="tabular-nums" size="sm" weight="medium">
                {formatCents(actualCents)}
              </Text>
              {onPlan && categoryId ? (
                <Button
                  aria-label={`Planejar ${name}`}
                  onClick={() => onPlan(categoryId)}
                  size="sm"
                  variant="outline"
                >
                  Planejar
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  )
}
