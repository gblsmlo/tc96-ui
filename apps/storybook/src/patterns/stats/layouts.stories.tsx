import type { Meta, StoryObj } from '@storybook/react-vite'
import { MetricWidget } from '@tc96/patterns'
import {
  DeviceBreakdown,
  GoalMeter,
  OnTargetBadge,
  RevenueActions,
  RevenueChart,
  RevenueIcon,
  StatsCanvas,
  statsArgs,
} from './stats-fixtures.tsx'

const meta = {
  title: 'Patterns/Stats/Layouts',
  component: MetricWidget,
  decorators: [StatsCanvas],
  tags: ['!autodocs'],
  args: statsArgs,
} satisfies Meta<typeof MetricWidget>

export default meta

type Story = StoryObj<typeof meta>

/** For a row of cards where each needs a mark to be found at a glance. */
export const IconAfterLabel: Story = { args: { icon: <RevenueIcon /> } }

/** When the reader can act on the number, such as opening its report. */
export const ActionsAfterLabel: Story = { args: { icon: <RevenueActions /> } }

/** For a dense row of cards, where the value and the label share one line. */
export const ValueBesideLabel: Story = { args: { compact: true } }

/** When the section around the card already says what the number is. */
export const WithoutLabel: Story = {
  args: { 'aria-label': 'Total revenue', label: undefined },
}

/** When there is no earlier period to compare with. */
export const WithoutTrend: Story = {
  args: { change: undefined, changeLabel: undefined },
}

/** When a status says more than a comparison. */
export const BadgeBelowValue: Story = {
  args: { change: undefined, changeLabel: <OnTargetBadge /> },
}

/** When the path to the number fits beside it, in a short card. */
export const ChartBesideValue: Story = { args: { aside: <RevenueChart /> } }

/** When the path to the number matters as much as the number. */
export const ChartBelowValue: Story = { args: { children: <RevenueChart /> } }

/** When the number is measured against a goal. */
export const MeterBelowValue: Story = { args: { children: <GoalMeter /> } }

/** When the parts that add up to the number matter. */
export const BreakdownBelowValue: Story = {
  args: { children: <DeviceBreakdown /> },
}

/** A label longer than the card is cut on one line. */
export const TruncatedLabel: Story = {
  args: {
    label: 'Total revenue from recurring and one-time orders in every region',
  },
}
