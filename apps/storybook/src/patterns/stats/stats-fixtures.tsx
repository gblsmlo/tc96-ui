import {
  CheckCircleIcon,
  CurrencyDollarIcon,
  DotsThreeIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  formatAmount,
  IconFrame,
  MetricWidget,
  type MetricWidgetProps,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { type CardDensity, cardDensities } from '@tc96/primitives/card'
import { Gauge } from '@tc96/primitives/gauge'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import type { ReactElement } from 'react'

export const statsArgs = {
  change: 0.201,
  changeLabel: 'from last month',
  label: 'Total revenue',
  value: 45231.89,
}

export const StatsCanvas: Decorator = (Story) => (
  <div className="mx-auto w-full max-w-sm p-6">
    <Story />
  </div>
)

export const RevenueIcon = (): ReactElement => (
  <IconFrame shape="rounded">
    <CurrencyDollarIcon aria-hidden="true" />
  </IconFrame>
)

export const RevenueActions = (): ReactElement => (
  <Menu>
    <MenuTrigger
      aria-label="Total revenue actions"
      render={<Button size="icon-sm" variant="ghost" />}
    >
      <DotsThreeIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end">
      <MenuItem>View report</MenuItem>
      <MenuItem>Export CSV</MenuItem>
    </MenuPopup>
  </Menu>
)

export const OnTargetBadge = (): ReactElement => (
  <Badge size="large" variant="success">
    <CheckCircleIcon aria-hidden="true" />
    On target
  </Badge>
)

const weeklyRevenue = [
  8420, 9105, 8890, 9760, 9310, 10240, 9980, 10890, 10450, 11320, 11080, 12381,
]

export const RevenueChart = (): ReactElement => {
  const min = Math.min(...weeklyRevenue)
  const range = Math.max(...weeklyRevenue) - min
  const points = weeklyRevenue
    .map(
      (value, index) =>
        `${(index * 100) / (weeklyRevenue.length - 1)},${36 - ((value - min) / range) * 32}`,
    )
    .join(' ')
  return (
    <svg
      aria-label="Revenue over the last 12 weeks"
      className="h-12 w-full"
      preserveAspectRatio="none"
      role="img"
      viewBox="0 0 100 40"
    >
      <polyline
        fill="none"
        points={points}
        stroke="var(--chart-1)"
        strokeLinejoin="round"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

const revenueGoal = 60000
const wholeCurrency = { maximumFractionDigits: 0 }

export const GoalMeter = (): ReactElement => (
  <div className="grid gap-2">
    <Gauge
      aria-label="Monthly goal"
      max={revenueGoal}
      value={statsArgs.value}
    />
    <p className="text-muted-foreground text-sm tabular-nums">
      Goal: {formatAmount(revenueGoal, wholeCurrency)}
    </p>
  </div>
)

const revenueByDevice = [
  { id: 'desktop', label: 'Desktop', value: 29401 },
  { id: 'mobile', label: 'Mobile', value: 11308 },
  { id: 'tablet', label: 'Tablet', value: 4522.89 },
]

export const DeviceBreakdown = (): ReactElement => (
  <ul aria-label="Revenue by device" className="grid gap-2.5 text-sm">
    {revenueByDevice.map((device, index) => (
      <li className="flex items-center gap-2" key={device.id}>
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: `var(--chart-${index + 1})` }}
        />
        <span className="flex-1 truncate">{device.label}</span>
        <span className="font-medium tabular-nums">
          {formatAmount(device.value, wholeCurrency)}
        </span>
      </li>
    ))}
  </ul>
)

export const SizeComparison = (
  props: Readonly<MetricWidgetProps>,
): ReactElement => (
  <div className="grid gap-4">
    <MetricWidget {...props} label="Default" />
    <MetricWidget {...props} label="Small" size="sm" />
  </div>
)

export const densityLabels: Record<CardDensity, string> = {
  compact: 'Compact',
  medium: 'Medium',
  comfortable: 'Comfortable',
}

export const DensityComparison = (
  props: Readonly<MetricWidgetProps>,
): ReactElement => (
  <div className="grid gap-4">
    {cardDensities.map((density) => (
      <MetricWidget
        {...props}
        density={density}
        key={density}
        label={densityLabels[density]}
      />
    ))}
  </div>
)
