import { ProgressHud } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { progressHudArgs } from './progress-hud-fixtures.tsx'

const meta = preview.meta({
  args: progressHudArgs,
  component: ProgressHud,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Gamification/ProgressHud',
})

export const Default = meta.story()
