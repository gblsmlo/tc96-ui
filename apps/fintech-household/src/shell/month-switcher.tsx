import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { Button, Text } from '@tc96/ui/web'
import { addMonths, dayNumberOf } from '../domain/days.ts'
import { formatMonth, formatRange } from '../domain/format.ts'
import type { FinancialMonth, Month } from '../domain/types.ts'

interface MonthSwitcherProps {
  month: FinancialMonth
  onMonthChange: (month: Month) => void
}

export function MonthSwitcher({
  month,
  onMonthChange,
}: Readonly<MonthSwitcherProps>) {
  const move = (count: number) => onMonthChange(addMonths(month.month, count))

  return (
    <div aria-label="Mês" className="flex items-center gap-1" role="group">
      <Button
        aria-label="Mês anterior"
        onClick={() => move(-1)}
        size="icon-sm"
        variant="ghost"
      >
        <CaretLeftIcon aria-hidden="true" />
      </Button>
      <div aria-live="polite" className="min-w-40 text-center">
        <Text render={<p />} size="sm" weight="medium">
          {formatMonth(month.month)}
        </Text>
        {dayNumberOf(month.start) === 1 ? null : (
          <Text foreground="muted" render={<p />} size="xs">
            {formatRange(month)}
          </Text>
        )}
      </div>
      <Button
        aria-label="Próximo mês"
        onClick={() => move(1)}
        size="icon-sm"
        variant="ghost"
      >
        <CaretRightIcon aria-hidden="true" />
      </Button>
    </div>
  )
}
