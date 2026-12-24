import { LevelWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { levelWidgetArgs } from './level-widget-fixtures.tsx'

const meta = preview.meta({
  args: levelWidgetArgs,
  component: LevelWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Gamification/LevelWidget',
})

export const Default = meta.story()
