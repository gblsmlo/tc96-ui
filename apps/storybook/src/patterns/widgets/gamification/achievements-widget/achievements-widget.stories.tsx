import { AchievementsWidget } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { achievementsWidgetArgs } from './achievements-widget-fixtures.tsx'

const meta = preview.meta({
  args: achievementsWidgetArgs,
  component: AchievementsWidget,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Gamification/AchievementsWidget',
})

export const Default = meta.story()
