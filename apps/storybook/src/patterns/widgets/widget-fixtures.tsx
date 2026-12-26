import { CurrencyDollarIcon } from '@phosphor-icons/react'
import {
  Amount,
  IconFrame,
  StatList,
  TrendIndicator,
  type WidgetAction,
  WidgetPeriodToggle,
  type WidgetProps,
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns'
import { Skeleton } from '@tc96/primitives/skeleton'
import { type ReactElement, useState } from 'react'

export const salesTotal = (
  <Amount
    className={widgetValueClassName.comfortable}
    format={{ style: 'decimal' }}
    value={1284}
  />
)

const salesRanges = [
  { label: '7d', value: '7d' },
  { label: '30d', value: '30d' },
  { label: '90d', value: '90d' },
]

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

export const salesActions = [
  { id: 'export', label: 'Export' },
  { id: 'hide', label: 'Hide' },
] satisfies WidgetAction[]

const salesStats = [
  { id: 'open', label: 'Open', value: '312' },
  { id: 'won', label: 'Won', value: '946' },
  { id: 'lost', label: 'Lost', value: '26' },
]

export const salesIndicators = <StatList stats={salesStats} />

export const salesIndicatorsMuted = (
  <StatList align="center" stats={salesStats} variant="muted" />
)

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
      {salesIndicators}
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

export const titleWithIcon = (
  <span className="flex items-center gap-2">
    <IconFrame shape="rounded" size="sm">
      <CurrencyDollarIcon />
    </IconFrame>
    Sales
  </span>
)
