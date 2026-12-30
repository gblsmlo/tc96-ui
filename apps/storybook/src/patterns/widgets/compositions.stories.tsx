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
  title: 'Patterns/Widget/Compositions',
})

/** For the context of the title, such as the period it compares with. */
export const WithDescription = meta.story({
  args: { children: salesTotal, description: 'This quarter, all regions' },
})

/** For one number that leads the card. */
export const WithAmount = meta.story({
  args: { children: salesTotal },
})

/** For what completes the main number, on the same line. */
export const WithAmountLabel = meta.story({
  args: {
    children: (
      <Amount
        className={widgetValueClassName.comfortable}
        format={{ style: 'decimal' }}
        label="of 1,500 planned"
        value={1284}
      />
    ),
  },
})

/** For the numbers that break the main one down, in a `StatList` that closes the card. */
export const WithIndicators = meta.story({
  args: {
    children: (
      <>
        {salesTotal}
        <StatList stats={salesStats} />
      </>
    ),
  },
})

/** For indicators that read as one block: centered, in a muted box. */
export const WithMutedIndicators = meta.story({
  args: {
    children: (
      <>
        {salesTotal}
        <StatList align="center" stats={salesStats} variant="muted" />
      </>
    ),
  },
})
