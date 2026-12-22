import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@tc96/primitives/progress'
import preview from '../../../.storybook/preview'
import {
  LabeledProgress,
  ProgressCanvas,
  progressArgs,
} from './progress-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Progress',
  component: Progress,
  subcomponents: {
    ProgressIndicator,
    ProgressLabel,
    ProgressTrack,
    ProgressValue,
  },
  tags: ['autodocs'],
  decorators: [ProgressCanvas],
  args: progressArgs,
  render: (args) => <LabeledProgress {...args} />,
})

export const Default = meta.story()
