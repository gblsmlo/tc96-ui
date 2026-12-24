import { StreakWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { streakWidgetArgs } from './streak-widget-fixtures.tsx'

const meta = preview.meta({
  args: streakWidgetArgs,
  component: StreakWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Gamification/StreakWidget',
})

export const Default = meta.story()
