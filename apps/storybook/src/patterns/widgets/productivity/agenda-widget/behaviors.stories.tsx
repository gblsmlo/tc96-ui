import { AgendaWidget } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { agendaWidgetArgs } from './agenda-widget-fixtures.tsx'

const meta = preview.meta({
  args: { ...agendaWidgetArgs, onSelect: fn() },
  component: AgendaWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Productivity/AgendaWidget/Behaviors',
})

export const ListsTheEventsOfTheDayPicked = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /April 17/ }))
    await expect(
      canvas.getByRole('list', { name: 'Events of the day' }),
    ).toHaveTextContent('Design review10:00 AM – 11:00 AM')
    await expect(args.onSelect).toHaveBeenCalledOnce()
  },
})
