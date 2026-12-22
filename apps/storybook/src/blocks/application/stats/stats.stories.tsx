import type { Meta, StoryObj } from '@storybook/react-vite'
import { Stats1 as Stats1Block } from '@tc96/blocks/application/stats/stats-1'
import { fn } from 'storybook/test'
import { stats } from './fixtures/stats-1.ts'
import { Stats2 as Stats2Block } from '@tc96/blocks/application/stats/stats-2'
import { quotaUsage } from './fixtures/stats-2.ts'
import { Stats3 as Stats3Block } from '@tc96/blocks/application/stats/stats-3'
import { capacity } from './fixtures/stats-3.ts'
import { Stats4 as Stats4Block } from '@tc96/blocks/application/stats/stats-4'
import { leadsOverview } from './fixtures/stats-4.ts'
import { Stats5 as Stats5Block } from '@tc96/blocks/application/stats/stats-5'
import { salesAndChurn } from './fixtures/stats-5.ts'
import { Stats6 as Stats6Block } from '@tc96/blocks/application/stats/stats-6'
import { sleeves } from './fixtures/stats-6.ts'
import { Stats7 as Stats7Block } from '@tc96/blocks/application/stats/stats-7'
import { stats7Metrics } from './fixtures/stats-7.ts'
import { Stats8 as Stats8Block } from '@tc96/blocks/application/stats/stats-8'
import { oneAccountSummary } from './fixtures/stats-8.ts'

const meta = {
  component: Stats1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    Stats2: Stats2Block,
    Stats3: Stats3Block,
    Stats4: Stats4Block,
    Stats5: Stats5Block,
    Stats6: Stats6Block,
    Stats7: Stats7Block,
    Stats8: Stats8Block,
  },
  title: 'Blocks/Application/Stats',
} satisfies Meta<typeof Stats1Block>

export default meta

export const Stats1: StoryObj<typeof Stats1Block> = {
  args: { onRetry: fn(), onStatAction: fn(), stats },
  name: 'Stats1',
}

export const Stats2: StoryObj<typeof Stats2Block> = {
  args: {
    className: 'mx-auto max-w-md',
    cost: quotaUsage.cost,
    limit: quotaUsage.limit,
    onUpgrade: fn(),
    renewsAt: new Date(quotaUsage.renewsAt),
    timeZone: 'UTC',
    used: quotaUsage.used,
    onRetry: fn(),
  },
  name: 'Stats2',
  render: (args) => <Stats2Block {...args} />,
}

export const Stats3: StoryObj<typeof Stats3Block> = {
  args: { items: capacity, onRetry: fn() },
  name: 'Stats3',
  render: (args) => <Stats3Block {...args} />,
}

export const Stats4: StoryObj<typeof Stats4Block> = {
  args: {
    goal: leadsOverview.goal,
    onRangeChange: fn(),
    range: '30d',
    sources: leadsOverview.sources,
    total: leadsOverview.total,
    onRetry: fn(),
  },
  name: 'Stats4',
  render: (args) => <Stats4Block {...args} />,
}

export const Stats5: StoryObj<typeof Stats5Block> = {
  args: { items: salesAndChurn, onRetry: fn() },
  name: 'Stats5',
  render: (args) => <Stats5Block {...args} />,
}

export const Stats6: StoryObj<typeof Stats6Block> = {
  args: { onPeriodChange: fn(), period: 'month', sleeves, onRetry: fn() },
  name: 'Stats6',
  render: (args) => <Stats6Block {...args} />,
}

export const Stats7: StoryObj<typeof Stats7Block> = {
  args: { metrics: stats7Metrics, onRetry: fn() },
  name: 'Stats7',
  render: (args) => <Stats7Block {...args} />,
}

export const Stats8: StoryObj<typeof Stats8Block> = {
  args: { onRetry: fn(), summary: oneAccountSummary },
  name: 'Stats8',
  render: (args) => <Stats8Block {...args} />,
}
