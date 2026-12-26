import { Widget } from '@tc96/patterns'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WidgetCanvas } from './widgets-fixtures.tsx'
import { titleWithIcon, widgetArgs } from './widget-fixtures.tsx'

const meta = preview.meta({
  args: { ...widgetArgs, onActionSelect: fn() },
  component: Widget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widget/Variants',
})

/** For a header set apart from the body, on a frame around the card. */
export const Frame = meta.story({
  args: { title: titleWithIcon, variant: 'frame' },
})

/** For the one widget that has to stand out from the others around it. */
export const Inverted = meta.story({ args: { tone: 'inverted' } })
