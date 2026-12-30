import { CurrencyDollarIcon } from '@phosphor-icons/react'
import {
  Amount,
  IconFrame,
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

const titleWithIcon = (
  <span className="flex items-center gap-2">
    <IconFrame shape="rounded" size="sm">
      <CurrencyDollarIcon />
    </IconFrame>
    Sales
  </span>
)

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
  title: 'Patterns/Widget/Variants',
})

/** For a header set apart from the body, on a frame around the card. */
export const Frame = meta.story({
  args: { title: titleWithIcon, variant: 'frame' },
})

/** For the one widget that has to stand out from the others around it. */
export const Inverted = meta.story({ args: { tone: 'inverted' } })
