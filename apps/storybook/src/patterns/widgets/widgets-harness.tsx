import {
  Amount,
  StatList,
  TrendIndicator,
  WidgetPeriodToggle,
  type WidgetProps,
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns'
import { Skeleton } from '@tc96/primitives/skeleton'
import { type ReactElement, useState } from 'react'
import { salesActions, salesRanges, salesStats } from './widget-fixtures.tsx'

const salesTotal = (
  <Amount
    className={widgetValueClassName.comfortable}
    format={{ style: 'decimal' }}
    value={1284}
  />
)

function SalesRangeToggle(): ReactElement {
  const [range, setRange] = useState('30d')

  return (
    <WidgetPeriodToggle
      aria-label="Sales period"
      onValueChange={setRange}
      options={salesRanges}
      value={range}
    />
  )
}

export const widgetArgs = {
  action: <SalesRangeToggle />,
  actions: salesActions,
  actionsLabel: 'More actions',
  children: (
    <>
      <div className="grid grid-cols-1 gap-2">
        {salesTotal}
        <div className="flex items-center gap-2">
          <TrendIndicator
            format={{ signDisplay: 'exceptZero', style: 'percent' }}
            value={0.044}
          />
          <span className={widgetTextClassName.caption}>closed orders</span>
        </div>
      </div>
      <StatList stats={salesStats} />
    </>
  ),
  skeleton: (
    <div className="grid gap-5">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-10 w-full" />
    </div>
  ),
  title: 'Sales',
} satisfies WidgetProps
