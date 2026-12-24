import {
  BalanceWidget,
  WidgetPeriodToggle,
  type WidgetPeriodToggleProps,
} from '@tc96/patterns'
import { type ReactElement, useState } from 'react'

const balances = {
  month: [
    { label: 'May 1', value: 45120 },
    { label: 'May 15', value: 45710 },
    { label: 'May 31', value: 48250.75 },
  ],
  year: [
    { label: 'Jun', value: 29800 },
    { label: 'Dec', value: 38200 },
    { label: 'May', value: 48250.75 },
  ],
}

type BalancePeriod = keyof typeof balances

export const widgetPeriodToggleArgs = {
  'aria-label': 'Balance period',
  options: [
    { label: 'Month', value: 'month' },
    { label: 'Year', value: 'year' },
  ],
} satisfies WidgetPeriodToggleProps<BalancePeriod>

export function BalanceByPeriod({
  onValueChange,
}: Readonly<{ onValueChange?: (period: string) => void }>): ReactElement {
  const [period, setPeriod] = useState<BalancePeriod>('month')

  return (
    <BalanceWidget
      action={
        <WidgetPeriodToggle
          {...widgetPeriodToggleArgs}
          onValueChange={(next) => {
            setPeriod(next)
            onValueChange?.(next)
          }}
          value={period}
        />
      }
      data={balances[period]}
      title="Total balance"
      value={48250.75}
    />
  )
}
