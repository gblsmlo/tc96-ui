import { QuestsWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { questsWidgetArgs } from './quests-widget-fixtures.tsx'

const meta = preview.meta({
  args: questsWidgetArgs,
  component: QuestsWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Gamification/QuestsWidget',
})

export const Default = meta.story()
