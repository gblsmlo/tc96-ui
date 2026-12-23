import type { Meta, StoryObj } from '@storybook/react-vite'
import { MetricWidget } from '@tc96/patterns'
import { expect } from 'storybook/test'
import {
  RevenueChart,
  DensityComparison,
  SizeComparison,
  StatsCanvas,
  densityLabels,
  statsArgs,
} from './stats-fixtures.tsx'

const meta = {
  title: 'Patterns/Stats/Behaviors',
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  args: statsArgs,
} satisfies Meta<typeof MetricWidget>

export default meta

type Story = StoryObj<typeof meta>

export const NamesTheRegionByItsLabel: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('region', { name: 'Total revenue' }),
    ).toHaveTextContent('$45,231.89')
  },
}

export const NamesTheRegionByItsAriaLabelWithoutALabel: Story = {
  args: { 'aria-label': 'Revenue this month', label: undefined },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('region', { name: 'Revenue this month' }),
    ).toHaveTextContent(/^\$45,231\.89/)
  },
}

export const FormatsTheValueAsAPercent: Story = {
  args: {
    format: { maximumFractionDigits: 1, style: 'percent' },
    value: 0.999,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveTextContent('99.9%')
  },
}

export const KeepsATextValueAsWritten: Story = {
  args: { value: 'Not closed yet' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Not closed yet')).toBeVisible()
  },
}

export const AnnouncesARise: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveTextContent('Up 20.10%')
  },
}

export const AnnouncesAFall: Story = {
  args: { change: -0.043 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveTextContent('Down 4.30%')
  },
}

export const ReplacesTheTrendWords: Story = {
  args: { trendLabels: { down: 'Fell', flat: 'Steady at', up: 'Rose' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveTextContent('Rose 20.10%')
  },
}

export const DropsTheTrendRowWithoutAChange: Story = {
  args: { change: undefined, changeLabel: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveTextContent(
      /^Total revenue\$45,231\.89$/,
    )
  },
}

export const CompactPutsTheValueBeforeTheLabel: Story = {
  args: { compact: true },
  play: async ({ canvas }) => {
    const value = canvas.getByText('$45,231').getBoundingClientRect()
    const label = canvas.getByText('Total revenue').getBoundingClientRect()
    await expect(value.right).toBeLessThanOrEqual(label.left)
    await expect(label.top).toBeLessThan(value.bottom)
  },
}

export const PutsTheAsideAfterTheValue: Story = {
  args: { aside: <RevenueChart /> },
  play: async ({ canvas }) => {
    const value = canvas.getByText('$45,231').getBoundingClientRect()
    const chart = canvas.getByRole('img').getBoundingClientRect()
    await expect(chart.width).toBeGreaterThan(0)
    await expect(chart.left).toBeGreaterThanOrEqual(value.right)
    await expect(chart.top).toBeLessThan(
      canvas.getByText('from last month').getBoundingClientRect().bottom,
    )
  },
}

export const SmallIsShorterThanDefault: Story = {
  render: (args) => <SizeComparison {...args} />,
  play: async ({ canvas }) => {
    const heightOf = (name: string) =>
      canvas.getByRole('region', { name }).getBoundingClientRect().height
    await expect(heightOf('Small')).toBeLessThan(heightOf('Default'))
  },
}

export const EachDensityIsTallerThanTheLast: Story = {
  render: (args) => <DensityComparison {...args} />,
  play: async ({ canvas }) => {
    const heightOf = (name: string) =>
      canvas.getByRole('region', { name }).getBoundingClientRect().height
    const medium = heightOf(densityLabels.medium)
    await expect(heightOf(densityLabels.compact)).toBeLessThan(medium)
    await expect(heightOf(densityLabels.comfortable)).toBeGreaterThan(medium)
  },
}
