import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '@tc96/primitives/badge'
import {
  AreaMetricWidget,
  MetricWidget,
  TrendIndicator,
} from '@tc96/patterns'
import { expect, within } from 'storybook/test'
import { metaComponent } from '../../test-utils/meta-component'
import { initialCampaigns } from '../collection/fixtures/campaigns'
import {
  DeliveryCard,
  LearningCard,
  ReachCard,
  SpendCard,
} from './fixtures/campaign-cards.tsx'
import { StatsCanvas } from './stats-canvas.tsx'
import {
  type StatsControls,
  statsControlArgs,
  statsControlArgTypes,
} from './stats-controls.ts'
import {
  AccentBorderCard,
  ActionsCard,
  BreakdownCard,
  ComparisonCard,
  ComposedMetric,
  DonutCard,
  LeadsOverviewCard,
  PreviousPeriodCard,
  ProgressCard,
  StatusCard,
  ToggleCard,
} from './stats-layouts.tsx'

const pausedNames = ['Blog · Guia de presentes', 'Atendimento via WhatsApp']

const meta = {
  args: {
    change: 0.201,
    changeLabel: 'from last month',
    format: 'currency',
    icon: false,
    label: 'Total revenue',
    size: 'default',
    sparkline: false,
    tone: 'default',
    trend: true,
    value: 45231.89,
  },
  argTypes: statsControlArgTypes,
  component: metaComponent(MetricWidget),
  decorators: [StatsCanvas],
  parameters: { layout: 'padded' },
  render: (args) => <ComposedMetric {...args} />,
  subcomponents: { AreaMetricWidget },
  title: 'Patterns/Stats',
} satisfies Meta<StatsControls>

export default meta

type Story = StoryObj<StatsControls>

export const Default: Story = {
  render: () => (
    <MetricWidget
      change={0.201}
      changeLabel="from last month"
      label="Total revenue"
      size="default"
      tone="default"
      value={45231.89}
    />
  ),
}

export const TrendDown: Story = { args: { change: -0.043 } }

export const TrendFlat: Story = { args: { change: 0 } }

export const Inverted: Story = { args: { tone: 'inverted' } }

export const WithIcon: Story = {
  render: () => <ComposedMetric {...statsControlArgs} icon />,
}

export const Compact: Story = {
  render: () => <ComposedMetric {...statsControlArgs} compact icon size="sm" />,
}

export const WithSparkline: Story = {
  render: () => (
    <ComposedMetric
      {...statsControlArgs}
      changeLabel=""
      format="decimal"
      label="Active users"
      sparkline
      trend={false}
      value={2350}
    />
  ),
}

export const WithArea: Story = {
  render: () => (
    <AreaMetricWidget
      caption="store.example.com, 28 days"
      format={{ maximumFractionDigits: 1, notation: 'compact' }}
      label="Revenue"
      points={[1.8, 2.1, 1.9, 2.4, 2.2, 2.6, 2.3, 2.5, 2.9, 2.7, 3.1, 2.8]}
      value={62400}
    />
  ),
}

export const WithProgress: Story = {
  render: () => <ProgressCard />,
}

export const WithComparison: Story = {
  render: () => <ComparisonCard />,
}

export const WithBreakdown: Story = {
  render: () => <BreakdownCard />,
}

export const WithDonut: Story = {
  render: () => <DonutCard />,
}

export const WithStatus: Story = {
  render: () => (
    <div className="grid gap-4">
      <StatusCard label="API" />
      <StatusCard health="degraded" label="Database" uptime={0.982} />
      <StatusCard health="critical" label="Queue" uptime={0.874} />
    </div>
  ),
}

export const WithPeriodToggle: Story = {
  render: () => <ToggleCard />,
}

export const WithAccentBorder: Story = {
  render: () => <AccentBorderCard />,
}

export const WithActions: Story = {
  render: () => <ActionsCard />,
}

export const WithPreviousPeriod: Story = {
  render: () => <PreviousPeriodCard />,
}

export const WithLeadsOverview: Story = {
  parameters: { statsCanvas: 'wide' },
  render: () => <LeadsOverviewCard />,
}

const card = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement).getByRole('region', { name })

export const NamesTheRegionByItsLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MetricWidget label="Total revenue" value={45231.89} />,
  play: async ({ canvasElement }) => {
    const region = card(canvasElement, 'Total revenue')
    await expect(region).toHaveAttribute('data-widget', 'metric')
    await expect(region).toHaveAttribute('data-tone', 'default')
    await expect(region).toHaveTextContent('$45,231.89')
  },
}

export const MarksACompactCard: Story = {
  name: 'Marks a compact card and puts the value beside the label',
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid gap-4">
      <MetricWidget compact label="Compact" value={120} />
      <MetricWidget label="Default" value={120} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const compact = card(canvasElement, 'Compact')
    await expect(compact).toHaveAttribute('data-compact')
    const label = within(compact).getByText('Compact')
    await expect(label.previousElementSibling).toHaveTextContent('120')
    const valueBox = label.previousElementSibling?.getBoundingClientRect()
    const labelBox = label.getBoundingClientRect()
    await expect(valueBox?.right).toBeLessThanOrEqual(labelBox.left)
    await expect(card(canvasElement, 'Default')).not.toHaveAttribute(
      'data-compact',
    )
  },
}

export const FormatsANumericValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid gap-4">
      <MetricWidget label="Revenue" value={45231.89} />
      <MetricWidget
        format={{ maximumFractionDigits: 1, style: 'percent' }}
        label="Uptime"
        value={0.999}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'Revenue')).toHaveTextContent('$45,231.89')
    await expect(card(canvasElement, 'Uptime')).toHaveTextContent('99.9%')
  },
}

export const ShowsTheTrendWithItsDirection: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="grid gap-4">
      <MetricWidget
        change={0.201}
        changeLabel="from last month"
        label="Revenue"
        value={45231.89}
      />
      <MetricWidget change={-0.05} label="Churn" value={120} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const revenue = card(canvasElement, 'Revenue')
    await expect(revenue).toHaveTextContent('Alta de 20.10%')
    await expect(revenue).toHaveTextContent('from last month')
    await expect(
      revenue.querySelector('[data-slot="trend-indicator"]'),
    ).toHaveAttribute('data-direction', 'up')
    const churn = card(canvasElement, 'Churn')
    await expect(churn).toHaveTextContent('Queda de 5.00%')
    await expect(
      churn.querySelector('[data-slot="trend-indicator"]'),
    ).toHaveAttribute('data-direction', 'down')
  },
}

export const OmitsTheTrendRowWithoutChange: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MetricWidget label="Orders" value={1280} />,
  play: async ({ canvasElement }) => {
    const region = card(canvasElement, 'Orders')
    await expect(
      region.querySelector('[data-slot="trend-indicator"]'),
    ).toBeNull()
    await expect(region.querySelector('[data-slot="amount"]')).not.toBeNull()
  },
}

export const RendersANodeValueAsIs: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MetricWidget label="Status" value={<strong>Online</strong>} />,
  play: async ({ canvasElement }) => {
    const region = card(canvasElement, 'Status')
    await expect(within(region).getByText('Online')).toBeVisible()
    await expect(region.querySelector('[data-slot="amount"]')).toBeNull()
  },
}

export const AcceptsANodeAsTheChangeLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <MetricWidget
      changeLabel={
        <Badge size="large" variant="success">
          Healthy
        </Badge>
      }
      format={{ maximumFractionDigits: 1, style: 'percent' }}
      label="System status"
      value={0.999}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'System status')).toHaveTextContent(
      '99.9%Healthy',
    )
  },
}

export const PlacesTheIconBesideTheLabelAndChildrenBelow: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <MetricWidget
      icon={<TrendIndicator value={0.125} />}
      label="Total sales"
      value={23456}
    >
      <p>Chart area</p>
    </MetricWidget>
  ),
  play: async ({ canvasElement }) => {
    const region = card(canvasElement, 'Total sales')
    const header = within(region).getByText('Total sales').parentElement
    await expect(
      header?.querySelector('[data-slot="trend-indicator"]'),
    ).toHaveAttribute('data-direction', 'up')
    await expect(within(region).getByText('Chart area')).toBeVisible()
  },
}

export const ForwardsClassNameToTheFrame: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <MetricWidget
      className="border-s-2 border-s-success"
      label="Total sales"
      value={23456}
    />
  ),
  play: async ({ canvasElement }) => {
    const region = card(canvasElement, 'Total sales')
    await expect(region).toHaveClass('border-s-2')
    await expect(region).toHaveClass('border-s-success')
  },
}

export const SmallSizeShrinksTheValue: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <MetricWidget label="Inflow" size="sm" value={28278} />,
  play: async ({ canvasElement }) => {
    const region = card(canvasElement, 'Inflow')
    await expect(region).toHaveAttribute('data-size', 'sm')
    await expect(region.querySelector('.text-2xl')).toHaveTextContent('28,278')
    await expect(region.querySelector('.text-4xl')).toBeNull()
  },
}

export const InvertedWrapsTheCardInTheDarkTheme: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <MetricWidget label="Conversion" tone="inverted" value={0.24} />
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector(
      '[data-slot="metric-widget-scope"]',
    )
    await expect(scope).toHaveClass('dark')
    await expect(scope).toHaveClass('contents')
    await expect(card(canvasElement, 'Conversion')).toHaveAttribute(
      'data-tone',
      'inverted',
    )
  },
}

export const AreaMetricNamesTheRegionAndHidesTheChart: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <AreaMetricWidget
      caption="Last 28 days"
      format={{ style: 'decimal' }}
      label="Signups"
      points={[120, 140, 132, 168, 150]}
      value={4238}
    />
  ),
  play: async ({ canvasElement }) => {
    const region = card(canvasElement, 'Signups')
    await expect(region).toHaveAttribute('data-widget', 'area-metric')
    await expect(region).toHaveTextContent('Last 28 days')
    await expect(region).toHaveTextContent('4,238')
    const chart = region.querySelector('[data-slot="area-metric-chart"]')
    await expect(chart).toHaveAttribute('aria-hidden', 'true')
    await expect(chart?.querySelector('svg.recharts-surface')).not.toBeNull()
  },
}

export const AreaMetricDropsTheChartBelowTwoPoints: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <AreaMetricWidget label="Licenses" points={[3297]} value={3297} />
  ),
  play: async ({ canvasElement }) => {
    await expect(
      card(canvasElement, 'Licenses').querySelector(
        '[data-slot="area-metric-chart"]',
      ),
    ).toBeNull()
  },
}

const legendOf = (canvasElement: HTMLElement) =>
  within(card(canvasElement, 'Investido'))
    .getAllByRole('listitem')
    .map((item) => item.textContent?.replace(/\s/g, ' '))

export const CampaignSpend: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SpendCard campaigns={initialCampaigns} />,
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'Investido')).toHaveTextContent(
      'R$ 19.831,80',
    )
    await expect(legendOf(canvasElement)).toEqual([
      'Vendas38,7%',
      'Reconhecimento25,2%',
      'Promoção do app15,7%',
      'Outros20,4%',
    ])
  },
}

export const CampaignSpendSingleObjective: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <SpendCard
      campaigns={initialCampaigns.filter(
        (campaign) => campaign.objective === 'sales',
      )}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(legendOf(canvasElement)).toEqual(['Vendas100%'])
  },
}

export const CampaignSpendEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SpendCard campaigns={[]} />,
  play: async ({ canvasElement }) => {
    await expect(
      within(card(canvasElement, 'Investido')).queryByRole('list'),
    ).toBeNull()
  },
}

export const CampaignReach: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ReachCard campaigns={initialCampaigns} />,
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'Alcance')).toHaveTextContent('823.530')
  },
}

export const CampaignReachEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ReachCard campaigns={[]} />,
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'Alcance')).toHaveTextContent(
      'Sem impressões',
    )
  },
}

export const CampaignsDelivering: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <DeliveryCard campaigns={initialCampaigns} />,
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'Em veiculação')).toHaveTextContent(
      '5de 10 campanhas · 50%',
    )
  },
}

export const CampaignsDeliveringAfterPause: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <DeliveryCard
      campaigns={initialCampaigns.map((campaign) =>
        pausedNames.includes(campaign.name)
          ? { ...campaign, status: 'paused' as const }
          : campaign,
      )}
    />
  ),
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'Em veiculação')).toHaveTextContent(
      '3de 10 campanhas · 30%',
    )
  },
}

export const CampaignsLearning: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LearningCard campaigns={initialCampaigns} />,
  play: async ({ canvasElement }) => {
    await expect(
      within(card(canvasElement, 'Em aprendizado')).getByRole('meter', {
        name: 'Resultados na fase de aprendizado',
      }),
    ).toHaveAttribute('aria-valuenow', '69')
  },
}

export const CampaignsLearningEmpty: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LearningCard campaigns={[]} />,
  play: async ({ canvasElement }) => {
    await expect(card(canvasElement, 'Em aprendizado')).toHaveTextContent(
      'Nenhuma campanha em aprendizado',
    )
  },
}
