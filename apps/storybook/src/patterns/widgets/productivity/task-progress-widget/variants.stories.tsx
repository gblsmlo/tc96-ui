import { TaskProgressWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { taskProgressWidgetArgs } from './task-progress-widget-fixtures.tsx'

const meta = preview.meta({
  args: taskProgressWidgetArgs,
  component: TaskProgressWidget,
  decorators: [WidgetCanvas],
  tags: ['!autodocs'],
  title: 'Patterns/Widgets/Productivity/TaskProgressWidget/Variants',
})

/** For the one card of a row that has to stand out. */
export const Inverted = meta.story({ args: { tone: 'inverted' } })
