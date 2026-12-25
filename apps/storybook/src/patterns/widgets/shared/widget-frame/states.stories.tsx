import { WidgetFrame } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { widgetFrameArgs } from './widget-frame-fixtures.tsx'

const meta = preview.meta({
  args: widgetFrameArgs,
  component: WidgetFrame,
  decorators: [WidgetCanvas],
  title: 'Patterns/Widgets/Shared/WidgetFrame/States',
})

export const Loading = meta.story({ args: { pending: true } })

export const Failed = meta.story({
  args: { error: true, onRetry: fn() },
})

export const Empty = meta.story({ args: { empty: 'No sales yet' } })
