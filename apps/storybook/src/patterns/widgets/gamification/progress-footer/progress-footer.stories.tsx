import { ProgressFooter } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { progressFooterArgs } from './progress-footer-fixtures.tsx'

const meta = preview.meta({
  args: progressFooterArgs,
  component: ProgressFooter,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Gamification/ProgressFooter',
})

export const Default = meta.story()
