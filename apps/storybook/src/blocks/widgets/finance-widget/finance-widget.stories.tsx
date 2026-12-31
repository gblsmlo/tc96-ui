import type { Meta, StoryObj } from '@storybook/react-vite'
import { WidgetPeriodToggle } from '@tc96/patterns'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { FinanceWidget1 as FinanceWidget1Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-1'
import { FinanceWidget2 as FinanceWidget2Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-2'
import { FinanceWidget3 as FinanceWidget3Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-3'
import { FinanceWidget4 as FinanceWidget4Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-4'
import { FinanceWidget5 as FinanceWidget5Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-5'
import { FinanceWidget6 as FinanceWidget6Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-6'
import { FinanceWidget7 as FinanceWidget7Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-7'
import { FinanceWidget9 as FinanceWidget9Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-9'
import { FinanceWidget10 as FinanceWidget10Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-10'
import { FinanceWidget11 as FinanceWidget11Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-11'
import { FinanceWidget12 as FinanceWidget12Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-12'
import { FinanceWidget13 as FinanceWidget13Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-13'
import { FinanceWidget14 as FinanceWidget14Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-14'
import { FinanceWidget15 as FinanceWidget15Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-15'
import { FinanceWidget16 as FinanceWidget16Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-16'
import { FinanceWidget17 as FinanceWidget17Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-17'
import { FinanceWidget18 as FinanceWidget18Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-18'
import { FinanceWidget19 as FinanceWidget19Block } from '@tc96/blocks/widgets/finance-widget/finance-widget-19'
import { financeWidget11Args } from './fixtures/finance-widget-11.tsx'
import { financeWidget12Args } from './fixtures/finance-widget-12.ts'
import { financeWidget13Args } from './fixtures/finance-widget-13.ts'
import { financeWidget14Args } from './fixtures/finance-widget-14.ts'
import { financeWidget15Args } from './fixtures/finance-widget-15.ts'
import { financeWidget16Args } from './fixtures/finance-widget-16.tsx'
import { financeWidget17Args } from './fixtures/finance-widget-17.ts'
import { financeWidget18Args } from './fixtures/finance-widget-18.ts'
import { financeWidget19Args } from './fixtures/finance-widget-19.ts'
import { movers } from './fixtures/finance-widget-7.ts'
import { financeWidget1Args } from './fixtures/finance-widget-1.tsx'
import { financeWidget2Args } from './fixtures/finance-widget-2.tsx'
import { financeWidget3Args } from './fixtures/finance-widget-3.tsx'
import { financeWidget4Args } from './fixtures/finance-widget-4.tsx'
import { financeWidget5Args } from './fixtures/finance-widget-5.tsx'
import { financeWidget6Args } from './fixtures/finance-widget-6.tsx'
import { financeWidget9Args } from './fixtures/finance-widget-9.tsx'
import {
  assetChanges,
  type AssetPeriod,
  assetPeriods,
  financeWidget10Args,
} from './fixtures/finance-widget-10.tsx'
import {
  financeWidget1Labels,
  financeWidget2Labels,
  financeWidget3Labels,
  financeWidget4Labels,
  financeWidget5Labels,
  financeWidget6Labels,
  financeWidget7Labels,
  financeWidget9Labels,
  financeWidget10Labels,
  financeWidget11Labels,
  financeWidget12Labels,
  financeWidget13Labels,
  financeWidget14Labels,
  financeWidget15Labels,
  financeWidget16Labels,
  financeWidget17Labels,
  financeWidget18Labels,
  financeWidget19Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/finance-widget'

const meta = {
  component: FinanceWidget1Block,
  decorators: [
    (Story, { parameters }) => (
      <div
        className={
          parameters.dashboard
            ? 'mx-auto w-full max-w-7xl'
            : parameters.wide
              ? 'mx-auto w-full max-w-xl'
              : 'mx-auto w-full max-w-md'
        }
      >
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  subcomponents: {
    FinanceWidget2: FinanceWidget2Block,
    FinanceWidget3: FinanceWidget3Block,
    FinanceWidget4: FinanceWidget4Block,
    FinanceWidget5: FinanceWidget5Block,
    FinanceWidget6: FinanceWidget6Block,
    FinanceWidget7: FinanceWidget7Block,
    FinanceWidget9: FinanceWidget9Block,
    FinanceWidget10: FinanceWidget10Block,
    FinanceWidget11: FinanceWidget11Block,
    FinanceWidget12: FinanceWidget12Block,
    FinanceWidget13: FinanceWidget13Block,
    FinanceWidget14: FinanceWidget14Block,
    FinanceWidget15: FinanceWidget15Block,
    FinanceWidget16: FinanceWidget16Block,
    FinanceWidget17: FinanceWidget17Block,
    FinanceWidget18: FinanceWidget18Block,
    FinanceWidget19: FinanceWidget19Block,
  },
  title: 'Blocks/Widgets/Finance',
} satisfies Meta<typeof FinanceWidget1Block>

export default meta

export const FinanceWidget1: StoryObj<typeof FinanceWidget1Block> = {
  args: financeWidget1Args,
  name: 'FinanceWidget1',
  render: (args) => (
    <FinanceWidget1Block labels={financeWidget1Labels} {...args} />
  ),
}

export const FinanceWidget2: StoryObj<typeof FinanceWidget2Block> = {
  args: financeWidget2Args,
  name: 'FinanceWidget2',
  render: (args) => (
    <FinanceWidget2Block labels={financeWidget2Labels} {...args} />
  ),
}

export const FinanceWidget3: StoryObj<typeof FinanceWidget3Block> = {
  args: financeWidget3Args,
  name: 'FinanceWidget3',
  render: (args) => (
    <FinanceWidget3Block labels={financeWidget3Labels} {...args} />
  ),
}

export const FinanceWidget4: StoryObj<typeof FinanceWidget4Block> = {
  args: financeWidget4Args,
  name: 'FinanceWidget4',
  render: (args) => (
    <FinanceWidget4Block labels={financeWidget4Labels} {...args} />
  ),
}

export const FinanceWidget5: StoryObj<typeof FinanceWidget5Block> = {
  args: financeWidget5Args,
  name: 'FinanceWidget5',
  render: (args) => (
    <FinanceWidget5Block labels={financeWidget5Labels} {...args} />
  ),
}

export const FinanceWidget6: StoryObj<typeof FinanceWidget6Block> = {
  args: financeWidget6Args,
  name: 'FinanceWidget6',
  render: (args) => (
    <FinanceWidget6Block labels={financeWidget6Labels} {...args} />
  ),
}

export const FinanceWidget7: StoryObj<typeof FinanceWidget7Block> = {
  args: {
    movers,
    onRetry: fn(),
    onStatusFilterChange: fn(),
    statusFilter: [],
  },
  name: 'FinanceWidget7',
  parameters: { wide: true },
  render: function FinanceWidget7Story(args) {
    const [statusFilter, setStatusFilter] = useState(args.statusFilter ?? [])

    return (
      <FinanceWidget7Block
        labels={financeWidget7Labels}
        locale="pt-BR"
        {...args}
        movers={
          statusFilter.length
            ? args.movers.filter((mover) => statusFilter.includes(mover.status))
            : args.movers
        }
        onStatusFilterChange={(statuses) => {
          setStatusFilter(statuses)
          args.onStatusFilterChange?.(statuses)
        }}
        statusFilter={statusFilter}
      />
    )
  },
}

export const FinanceWidget9: StoryObj<typeof FinanceWidget9Block> = {
  args: financeWidget9Args,
  name: 'FinanceWidget9',
  render: (args) => (
    <FinanceWidget9Block
      labels={{
        ...financeWidget9Labels,
        change: 'nos últimos 6 meses',
        chart: 'Saldo por mês',
        empty: 'Sem histórico',
      }}
      {...args}
    />
  ),
}

export const FinanceWidget10: StoryObj<typeof FinanceWidget10Block> = {
  args: financeWidget10Args,
  name: 'FinanceWidget10',
  render: function FinanceWidget10Story(args) {
    const [period, setPeriod] = useState<AssetPeriod>('24h')

    return (
      <FinanceWidget10Block
        labels={{
          ...financeWidget10Labels,
          empty: 'Sem ativos',
          list: 'Líderes de mercado',
        }}
        action={
          <WidgetPeriodToggle
            aria-label="Período"
            onValueChange={setPeriod}
            options={assetPeriods}
            value={period}
          />
        }
        {...args}
        assets={args.assets.map((asset) => ({
          ...asset,
          change: assetChanges[period][asset.id],
        }))}
      />
    )
  },
}

export const FinanceWidget11: StoryObj<typeof FinanceWidget11Block> = {
  args: { ...financeWidget11Args, onPay: fn() },
  name: 'FinanceWidget11',
  render: (args) => (
    <FinanceWidget11Block labels={financeWidget11Labels} {...args} />
  ),
}

export const FinanceWidget12: StoryObj<typeof FinanceWidget12Block> = {
  args: financeWidget12Args,
  name: 'FinanceWidget12',
  render: (args) => (
    <FinanceWidget12Block labels={financeWidget12Labels} {...args} />
  ),
}

export const FinanceWidget13: StoryObj<typeof FinanceWidget13Block> = {
  args: { ...financeWidget13Args, onSave: fn() },
  name: 'FinanceWidget13',
  render: (args) => (
    <FinanceWidget13Block labels={financeWidget13Labels} {...args} />
  ),
}

export const FinanceWidget14: StoryObj<typeof FinanceWidget14Block> = {
  args: { ...financeWidget14Args, onSettle: fn() },
  name: 'FinanceWidget14',
  render: (args) => (
    <FinanceWidget14Block labels={financeWidget14Labels} {...args} />
  ),
}

export const FinanceWidget15: StoryObj<typeof FinanceWidget15Block> = {
  args: { ...financeWidget15Args, onAnswer: fn() },
  name: 'FinanceWidget15',
  render: (args) => (
    <FinanceWidget15Block labels={financeWidget15Labels} {...args} />
  ),
}

export const FinanceWidget16: StoryObj<typeof FinanceWidget16Block> = {
  args: { ...financeWidget16Args, onAnswer: fn() },
  name: 'FinanceWidget16',
  render: (args) => (
    <FinanceWidget16Block labels={financeWidget16Labels} {...args} />
  ),
}

export const FinanceWidget17: StoryObj<typeof FinanceWidget17Block> = {
  args: {
    ...financeWidget17Args,
    onBuy: fn(),
    onDrop: fn(),
    onTurnIntoGoal: fn(),
    onVote: fn(),
    onWait: fn(),
  },
  name: 'FinanceWidget17',
  render: (args) => (
    <FinanceWidget17Block labels={financeWidget17Labels} {...args} />
  ),
}

export const FinanceWidget18: StoryObj<typeof FinanceWidget18Block> = {
  args: { ...financeWidget18Args, onMonthChange: fn(), showNet: true },
  name: 'FinanceWidget18',
  parameters: { dashboard: true },
  render: function FinanceWidget18Story(args) {
    const [month, setMonth] = useState(args.month)
    const widget = {
      labels: financeWidget18Labels,
      ...args,
      month,
      onMonthChange: (next: string) => {
        setMonth(next)
        args.onMonthChange?.(next)
      },
    }

    return (
      <div className="grid items-start gap-4 xl:grid-cols-4">
        <FinanceWidget18Block {...widget} className="xl:col-span-3" />
        <FinanceWidget18Block {...widget} title="Dia a dia" />
      </div>
    )
  },
}

export const FinanceWidget19: StoryObj<typeof FinanceWidget19Block> = {
  args: {
    ...financeWidget19Args,
    display: 'bills',
    onMonthChange: fn(),
    showTotal: true,
  },
  argTypes: {
    display: { control: 'inline-radio', options: ['bills', 'dots'] },
  },
  name: 'FinanceWidget19',
  parameters: { dashboard: true },
  render: function FinanceWidget19Story(args) {
    const [month, setMonth] = useState(args.month)
    const widget = {
      labels: financeWidget19Labels,
      ...args,
      month,
      onMonthChange: (next: string) => {
        setMonth(next)
        args.onMonthChange?.(next)
      },
    }

    return (
      <div className="grid items-start gap-4 xl:grid-cols-4">
        <FinanceWidget19Block {...widget} className="xl:col-span-3" />
        <FinanceWidget19Block {...widget} title="Contas do mês" />
      </div>
    )
  },
}
