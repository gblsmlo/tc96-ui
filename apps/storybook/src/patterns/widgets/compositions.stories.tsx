import { Amount, Widget, widgetValueClassName } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WidgetCanvas } from './widgets-fixtures.tsx'
import {
  salesIndicators,
  salesIndicatorsMuted,
  salesTotal,
  widgetArgs,
} from './widget-fixtures.tsx'

const meta = preview.meta({
  args: { ...widgetArgs, onActionSelect: fn() },
  component: Widget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widget/Compositions',
})

/** For one number that leads the card. */
export const WithAmount = meta.story({
  args: { children: salesTotal },
})

/** For the numbers that break the main one down, in a `StatList` that closes the card. */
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

export const WithIndicators = meta.story({
  args: {
    children: (
      <>
        {salesTotal}
        {salesIndicators}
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
        {salesIndicatorsMuted}
      </>
    ),
  },
})
