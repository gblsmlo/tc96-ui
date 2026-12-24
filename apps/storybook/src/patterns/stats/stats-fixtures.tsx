import type { Decorator } from '@storybook/react-vite'
import { MetricWidget, type MetricWidgetProps } from '@tc96/patterns'
import { type CardDensity, cardDensities } from '@tc96/primitives/card'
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
