import { AgendaWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { agendaWidgetArgs } from './agenda-widget-fixtures.tsx'

const meta = preview.meta({
  args: agendaWidgetArgs,
  component: AgendaWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Productivity/AgendaWidget/States',
})

/** The chosen day has no events: `emptyLabel` takes the place of the list. */
export const Empty = meta.story({ args: { events: [] } })
