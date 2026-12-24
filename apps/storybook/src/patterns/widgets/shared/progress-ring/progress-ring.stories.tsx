import { ProgressRing } from '@tc96/patterns'
import preview from '../../../../../.storybook/preview'
import { WidgetCanvas } from '../../widgets-fixtures.tsx'
import { progressRingArgs } from './progress-ring-fixtures.tsx'

const meta = preview.meta({
  args: progressRingArgs,
  component: ProgressRing,
  decorators: [WidgetCanvas],
  tags: ['autodocs'],
  title: 'Patterns/Widgets/Shared/ProgressRing',
})

export const Default = meta.story()
