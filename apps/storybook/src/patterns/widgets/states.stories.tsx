import { Widget } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WidgetCanvas } from './widgets-fixtures.tsx'
import { widgetArgs } from './widget-fixtures.tsx'

const meta = preview.meta({
  args: { ...widgetArgs, onActionSelect: fn() },
  component: Widget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widget/States',
})

/** The title stays while the data is on its way. */
export const Loading = meta.story({ args: { pending: true } })

/** The user can ask for the data again. */
export const Failed = meta.story({ args: { error: true, onRetry: fn() } })

/** There is nothing to list yet, and the widget says so. */
export const Empty = meta.story({ args: { empty: 'No sales yet' } })
