import {
  Amount,
  StatList,
  TrendIndicator,
  Widget,
  WidgetPeriodToggle,
  widgetTextClassName,
  widgetValueClassName,
} from '@tc96/patterns'
import { Skeleton } from '@tc96/primitives/skeleton'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { salesActions, salesRanges, salesStats } from './widget-fixtures.tsx'
import { WidgetCanvas, widgetControls } from './widgets-fixtures.tsx'

const salesTotal = (
  <Amount
    className={widgetValueClassName.comfortable}
    format={{ style: 'decimal' }}
    value={1284}
  />
)

function SalesRangeToggle() {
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

const meta = preview.meta({
  args: {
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
    onActionSelect: fn(),
    skeleton: (
      <div className="grid gap-5">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-10 w-full" />
      </div>
    ),
    title: 'Sales',
  },
  component: Widget,
  decorators: [WidgetCanvas],
  parameters: { controls: widgetControls },
  tags: ['!autodocs'],
  title: 'Patterns/Widget/States',
})

/** Only the title and the description stay while the data is on its way. */
export const Loading = meta.story({ args: { pending: true } })

/** The user can ask for the data again. */
export const Failed = meta.story({ args: { error: true, onRetry: fn() } })

/** There is nothing to list yet, and the widget says so. */
export const Empty = meta.story({ args: { empty: 'No sales yet' } })
