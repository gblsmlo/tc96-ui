import {
  AreaChart,
  BarChart,
  CategoryBarChart,
  ComboChart,
  DonutChart,
  LineChart,
  ScatterChart,
  Sparkline,
} from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { channelLegend, channelsArgs } from './fixtures/channels'
import { ChartCard } from './fixtures/chart-card'
import {
  onlineSeries,
  planLegend,
  planSeries,
  revenueArgs,
  revenueLegend,
} from './fixtures/months'
import { accountsArgs } from './scatter-chart/scatter-chart-fixtures'
import { sparklineArgs } from './sparkline/sparkline-fixtures'

const meta = preview.meta({
  title: 'Patterns/Charts/Layouts',
  parameters: { layout: 'padded' },
  tags: ['!autodocs'],
})

/** To follow a few series over time. */
export const LineInCard = meta.story({
  render: () => (
    <ChartCard
      description="January to August"
      legend={revenueLegend}
      title="Revenue by channel"
    >
      <LineChart {...revenueArgs} />
    </ChartCard>
  ),
})

/** To read the total and what each part adds to it. */
export const AreaInCard = meta.story({
  render: () => (
    <ChartCard
      description="January to August"
      legend={revenueLegend}
      title="Total revenue"
    >
      <AreaChart {...revenueArgs} stacked />
    </ChartCard>
  ),
})

/** To compare the series month by month. */
export const BarInCard = meta.story({
  render: () => (
    <ChartCard
      description="January to August"
      legend={revenueLegend}
      title="Revenue by month"
    >
      <BarChart {...revenueArgs} />
    </ChartCard>
  ),
})

/** To hold the result against its plan. */
export const ComboInCard = meta.story({
  render: () => (
    <ChartCard
      description="January to August"
      legend={planLegend}
      title="Revenue against the plan"
    >
      <ComboChart
        {...revenueArgs}
        ariaLabel="Revenue by month against the plan"
        series={[
          { ...onlineSeries, mark: 'bar' },
          { ...planSeries, dashed: true, mark: 'line' },
        ]}
      />
    </ChartCard>
  ),
})

/** To rank categories; the bars carry their names, so there is no legend. */
export const CategoryBarInCard = meta.story({
  render: () => (
    <ChartCard description="Year to date" title="Revenue by channel">
      <CategoryBarChart {...channelsArgs} />
    </ChartCard>
  ),
})

/** To show the share of each part of a whole. */
export const DonutInCard = meta.story({
  render: () => (
    <ChartCard
      description="Year to date"
      legend={channelLegend}
      title="Share of revenue"
    >
      <DonutChart {...channelsArgs} />
    </ChartCard>
  ),
})

/** To find how two measures relate; the chart draws its own legend. */
export const ScatterInCard = meta.story({
  render: () => (
    <ChartCard
      description="Each point is an account, sized by seats"
      title="Retention by revenue"
    >
      <ScatterChart {...accountsArgs} height={320} />
    </ChartCard>
  ),
})

/** To give a number its trend without axes. */
export const SparklineInCard = meta.story({
  render: () => (
    <ChartCard description="Last 9 weeks" title="Orders">
      <div className="flex items-end justify-between gap-4">
        <p className="font-semibold text-3xl tabular-nums">66</p>
        <Sparkline {...sparklineArgs} filled />
      </div>
    </ChartCard>
  ),
})
