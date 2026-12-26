import { Widget } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WidgetCanvas } from './widgets-fixtures.tsx'
import { salesIndicators, salesTotal, widgetArgs } from './widget-fixtures.tsx'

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

/** For the numbers that break the main one down, in a row that closes the card. */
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
